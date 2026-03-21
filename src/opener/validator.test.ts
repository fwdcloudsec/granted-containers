import {
    required,
    url,
    integer,
    boolean,
    fallback,
    oneOf,
    oneOfOrEmpty,
    atLeastOneRequired,
    sanitizeURLSearchParams,
} from "./validator";

describe("required", () => {
    it("returns the value if present", () => {
        expect(required("hello", "field")).toBe("hello");
    });

    it("throws if null", () => {
        expect(() => required(null, "field")).toThrow('"field" parameter is missing');
    });

    it("throws if empty string", () => {
        expect(() => required("", "name")).toThrow('"name" parameter is missing');
    });
});

describe("url", () => {
    it("returns a valid URL unchanged", () => {
        expect(url("https://example.com")).toBe("https://example.com/");
    });

    it("prepends https:// if missing", () => {
        expect(url("example.com")).toBe("https://example.com/");
    });

    it("returns null/empty as-is", () => {
        expect(url(null as any)).toBe(null);
        expect(url("")).toBe("");
    });

    it("throws on invalid URL even with https prefix", () => {
        expect(() => url("://bad")).toThrow();
    });
});

describe("integer", () => {
    it("parses a valid integer string", () => {
        expect(integer("42", "idx")).toBe(42);
    });

    it("parses negative integers", () => {
        expect(integer("-3", "idx")).toBe(-3);
    });

    it("returns empty values as-is", () => {
        expect(integer(null as any, "idx")).toBe(null);
        expect(integer("", "idx")).toBe("");
    });

    it("throws on non-integer", () => {
        expect(() => integer("abc", "idx")).toThrow('"idx" parameter should be an integer');
    });
});

describe("boolean", () => {
    it.each(["true", "yes", "on", "1"])("parses '%s' as true", (val) => {
        expect(boolean(val, "flag")).toBe(true);
    });

    it.each(["false", "no", "off", "0"])("parses '%s' as false", (val) => {
        expect(boolean(val, "flag")).toBe(false);
    });

    it("is case insensitive", () => {
        expect(boolean("TRUE", "flag")).toBe(true);
        expect(boolean("False", "flag")).toBe(false);
    });

    it("returns empty values as-is", () => {
        expect(boolean(null as any, "flag")).toBe(null);
    });

    it("throws on invalid boolean", () => {
        expect(() => boolean("maybe", "flag")).toThrow("should be a boolean");
    });
});

describe("fallback", () => {
    it("returns the value if present", () => {
        expect(fallback("default")("actual")).toBe("actual");
    });

    it("returns the fallback if empty", () => {
        expect(fallback("default")(null)).toBe("default");
        expect(fallback("default")("")).toBe("default");
    });
});

describe("oneOf", () => {
    it("returns the value if in the list", () => {
        expect(oneOf(["a", "b", "c"])("b", "letter")).toBe("b");
    });

    it("throws if not in the list", () => {
        expect(() => oneOf(["a", "b"])("z", "letter")).toThrow("should be a in a list");
    });
});

describe("oneOfOrEmpty", () => {
    it("allows empty values", () => {
        expect(oneOfOrEmpty(["a", "b"])(null, "x")).toBe(null);
        expect(oneOfOrEmpty(["a", "b"])("", "x")).toBe("");
    });

    it("validates non-empty values", () => {
        expect(oneOfOrEmpty(["a", "b"])("a", "x")).toBe("a");
        expect(() => oneOfOrEmpty(["a", "b"])("z", "x")).toThrow();
    });
});

describe("atLeastOneRequired", () => {
    it("passes if at least one param is present", () => {
        const validate = atLeastOneRequired(["a", "b"]);
        expect(validate({ a: "val" })).toEqual({ a: "val" });
    });

    it("throws if none are present", () => {
        const validate = atLeastOneRequired(["a", "b"]);
        expect(() => validate({})).toThrow('at least one of "a", "b" should be specified');
    });
});

describe("sanitizeURLSearchParams", () => {
    it("applies validators and returns sanitized params", () => {
        const schema: any = {
            name: [required],
            url: [required, url],
            __validators: [],
        };
        const qs = new URLSearchParams("name=test&url=https://example.com");
        const result = sanitizeURLSearchParams(qs, schema);
        expect(result).toEqual({ name: "test", url: "https://example.com/" });
    });

    it("skips empty params", () => {
        const schema: any = {
            name: [required],
            color: [],
            __validators: [],
        };
        const qs = new URLSearchParams("name=test");
        const result = sanitizeURLSearchParams(qs, schema);
        expect(result).toEqual({ name: "test" });
    });
});
