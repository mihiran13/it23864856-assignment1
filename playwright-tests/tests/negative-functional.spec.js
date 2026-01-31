import { test, expect } from "@playwright/test";

test.describe("Negative Functional Tests", () => {
  
  async function getSinhalaOutput(page) {
    await page.waitForTimeout(2500);
    const outputDiv = page.locator("div.h-80").first();
    const text = await outputDiv.textContent().catch(() => "");
    return text ? text.trim() : "";
  }
  
  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
  });

  test("Neg_Fun_0001 - Joined words", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mamagedharayanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0001 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0002 - Excessive spacing", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama          gedhara          yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0002 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0003 - Heavy slang", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("machang yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0003 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0004 - Long paragraph", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    const longText = "mama gedhara yanavaa. mama kaeema kanavaa. mama vaeda karanavaa. mama balan innavaa. mama yanavaa gedhara. api yanavaa paasal. oyaa enavaa gedhara. eyaa yanavaa gedhara. api kanavaa kaeema. oyaalaa enavadha gedhara. mama yanavaa paasal. api enavaa heta. oyaa giyaa iiyee. eyaa enavaa heta. api yanavaa issarahata.";
    await inputField.fill(longText);
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0004 - Output length:", output.length);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0005 - Simple with line", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama gedhara yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0005 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0006 - Excessive punctuation", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama!!!??? gedhara??? yanavaa!!!");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0006 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0007 - Numbers mixed with words", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama123gedhara456yanavaa");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0007 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0008 - Complex mixed language", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("machan mata meeting ekee link eka evanna puLuvandha?");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0008 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0009 - Extreme colloquial", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("adoo vaedak eeka hariyata karapan.");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0009 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Neg_Fun_0010 - Multiple words joined", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("matapaankannaoonee");
    const output = await getSinhalaOutput(page);
    console.log("Neg_Fun_0010 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

});