const mockClipboard = require("../jest/clipboard-mock");

jest.mock("../dist/index.js", () => mockClipboard);

describe("mockClipboard", () => {
	const { getString, useClipboard } = require("../dist/index.js");

	it("can get mock string", async () => {
		const result = await getString();
		const expected = "mockString";
		expect(result).toBe(expected);
	});

	it("can get useClipboardHook", async () => {
		const [result] = useClipboard();
		const expected = "mockString";
		expect(result).toBe(expected);
	});
});

describe("mockClipboard API coverage", () => {
	const Clipboard = require("../dist/index.js");

	it("mocks getStrings", async () => {
		expect(await Clipboard.getStrings()).toEqual(["mockString"]);
	});

	it("mocks setStrings", () => {
		expect(() => Clipboard.setStrings(["a", "b"])).not.toThrow();
	});

	it("mocks getImage", async () => {
		expect(typeof Clipboard.getImage).toBe("function");
		await Clipboard.getImage();
	});

	it("mocks hasNumber", async () => {
		expect(await Clipboard.hasNumber()).toBe(true);
	});

	it("mocks hasWebURL", async () => {
		expect(await Clipboard.hasWebURL()).toBe(true);
	});
});
