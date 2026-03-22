import { parseOpenerParams } from "./parser";

describe("parseOpenerParams", () => {
    const validHash = (params: string) =>
        `#ext%2Bgranted-containers:${params}`;

    it("parses valid params", () => {
        const result = parseOpenerParams(
            validHash("name=test&url=https%3A%2F%2Fexample.com%2F"),
        );
        expect(result).toEqual({
            name: "test",
            url: "https://example.com/",
            color: undefined,
            icon: undefined,
        });
    });

    it("parses optional color and icon", () => {
        const result = parseOpenerParams(
            validHash("name=test&url=https%3A%2F%2Fexample.com&color=blue&icon=fingerprint"),
        );
        expect(result.color).toBe("blue");
        expect(result.icon).toBe("fingerprint");
    });

    it("ignores invalid color values", () => {
        const result = parseOpenerParams(
            validHash("name=test&url=https%3A%2F%2Fexample.com&color=neon"),
        );
        expect(result.color).toBeUndefined();
    });

    it("ignores invalid icon values", () => {
        const result = parseOpenerParams(
            validHash("name=test&url=https%3A%2F%2Fexample.com&icon=rocket"),
        );
        expect(result.icon).toBeUndefined();
    });

    it("throws if hash does not start with #", () => {
        expect(() => parseOpenerParams("nohash")).toThrow("not a valid location hash");
    });

    it("throws on unknown protocol", () => {
        expect(() => parseOpenerParams("#other:name=test")).toThrow("unknown URI protocol");
    });

    it("throws if name is missing", () => {
        expect(() =>
            parseOpenerParams(validHash("url=https%3A%2F%2Fexample.com")),
        ).toThrow();
    });

    it("throws if url is missing", () => {
        expect(() => parseOpenerParams(validHash("name=test"))).toThrow();
    });
});
