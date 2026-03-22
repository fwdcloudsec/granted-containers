// Mock for `webextension-polyfill-ts`
// Covers browser APIs used across the codebase for both tests and Storybook.

export const browser: any = {
    runtime: {
        sendMessage: jest.fn().mockResolvedValue(undefined),
        getBrowserInfo: jest.fn().mockResolvedValue({ name: "Firefox", version: "100.0" }),
        onMessage: {
            addListener: jest.fn(),
        },
    },
    tabs: {
        executeScript: jest.fn().mockResolvedValue({ done: true }),
        getCurrent: jest.fn().mockResolvedValue({ id: 1, index: 0 }),
        create: jest.fn().mockResolvedValue({}),
        remove: jest.fn().mockResolvedValue(undefined),
        query: jest.fn().mockResolvedValue([]),
    },
    contextualIdentities: {
        query: jest.fn().mockResolvedValue([]),
        create: jest.fn().mockResolvedValue({ cookieStoreId: "mock-id" }),
        update: jest.fn().mockResolvedValue({}),
        remove: jest.fn().mockResolvedValue({}),
    },
    storage: {
        local: {
            get: jest.fn().mockResolvedValue({}),
            set: jest.fn().mockResolvedValue(undefined),
        },
    },
    windows: {
        WINDOW_ID_CURRENT: -2,
    },
};

export interface Tabs {
    Tab: {
        id: number;
    };
}

export interface ContextualIdentities {
    ContextualIdentity: {
        cookieStoreId: string;
        color: string;
        icon: string;
        name: string;
    };
}
