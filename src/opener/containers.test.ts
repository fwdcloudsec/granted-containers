import { colorFromContainerName, prepareContainer } from "./containers";
import { browser } from "webextension-polyfill-ts";

describe("colorFromContainerName", () => {
    it("should return a color from the array", () => {
        const color = colorFromContainerName("cf-proda");
        expect(color).toEqual("orange");
    });

    it("returns a consistent color for the same name", () => {
        const a = colorFromContainerName("my-container");
        const b = colorFromContainerName("my-container");
        expect(a).toBe(b);
    });

    it("returns different colors for different names", () => {
        const colors = new Set(
            ["alpha", "beta", "gamma", "delta", "epsilon"].map(colorFromContainerName),
        );
        expect(colors.size).toBeGreaterThan(1);
    });
});

describe("prepareContainer", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("creates a new container if none exists", async () => {
        (browser.contextualIdentities.query as jest.Mock).mockResolvedValue([]);
        (browser.contextualIdentities.create as jest.Mock).mockResolvedValue({
            cookieStoreId: "new-id",
        });
        (browser.storage.local.get as jest.Mock).mockResolvedValue({});

        const result = await prepareContainer({
            name: "test",
            url: "https://example.com",
            color: "blue",
            icon: "fingerprint",
        });

        expect(browser.contextualIdentities.create).toHaveBeenCalledWith({
            name: "test",
            color: "blue",
            icon: "fingerprint",
        });
        expect(result).toEqual({ cookieStoreId: "new-id" });
    });

    it("updates an existing container", async () => {
        const existing = {
            cookieStoreId: "existing-id",
            color: "red",
            icon: "briefcase",
        };
        (browser.contextualIdentities.query as jest.Mock).mockResolvedValue([existing]);

        const result = await prepareContainer({
            name: "test",
            url: "https://example.com",
            color: "blue",
        });

        expect(browser.contextualIdentities.update).toHaveBeenCalledWith(
            "existing-id",
            { color: "blue", icon: "briefcase" },
        );
        expect(browser.contextualIdentities.create).not.toHaveBeenCalled();
        expect(result).toBe(existing);
    });

    it("saves container ID to storage on create", async () => {
        (browser.contextualIdentities.query as jest.Mock).mockResolvedValue([]);
        (browser.contextualIdentities.create as jest.Mock).mockResolvedValue({
            cookieStoreId: "new-id",
        });
        (browser.storage.local.get as jest.Mock).mockResolvedValue({
            containers: ["old-id"],
        });

        await prepareContainer({ name: "test", url: "https://example.com" });

        expect(browser.storage.local.set).toHaveBeenCalledWith({
            containers: ["old-id", "new-id"],
        });
    });
});
