import { test, expect } from "@playwright/test";

test.describe("Positive Functional Tests", () => {
  
  // Simple helper function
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

  test("Pos_Fun_0001 - Simple sentence: api paasal yanavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("api paasal yanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0001 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0002 - Simple sentence: mata bath oonee", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mata bath oonee.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0002 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0003 - Compound sentence", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama gedhara yanavaa saha api kaeema kanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0003 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0004 - Complex sentence", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oya enavaanam mama balan innavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0004 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0005 - Interrogative: oyaata kohomadha?", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaata kohomadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0005 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0006 - Interrogative question", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaa kavadhdha enna hithan inne?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0006 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0007 - Imperative: vahaama enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("vahaama enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0007 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0008 - Imperative: enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0008 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0009 - Positive form: mama karanavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama karanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0009 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0010 - Negative form: mama karannee naehae", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama karannee naehae.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0010 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0011 - Greeting: aayuboovan", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("aayuboovan!");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0011 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0012 - Multi-word: mata oona", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mata oona.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0012 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0013 - Multi-word: gihin enna", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("gihin enna.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0013 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0014 - Repeated words: hari hari", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("hari hari.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0014 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0015 - Past tense", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama iiyee gedhara giyaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0015 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0016 - Present tense", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama dhaen vaeda karanavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0016 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0017 - Future tense", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama heta enavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0017 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0018 - Plural pronouns", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaalaa enavadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0018 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0019 - English word: mama computer balagannava", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama computer balagannava.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0019 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0020 - Punctuation: oyaa enavadha", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("oyaa enavadha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0020 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0021 - Numbers: mama 100 ganna oonee", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama 100 ganna oonee.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0021 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0022 - Time reference: mama paavathaeen enavaa", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("mama paavathaeen enavaa.");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0022 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

  test("Pos_Fun_0023 - Date: api yamu", async ({ page }) => {
  const inputField = page.locator('textarea').first();
  await inputField.fill("api yamu.");
  const output = await getSinhalaOutput(page);
  console.log("Pos_Fun_0023 - Output:", output);
  expect(output.length).toBeGreaterThan(0);
});

  test("Pos_Fun_0024 - Polite request: kiyanna puLuvandha", async ({ page }) => {
    const inputField = page.locator('textarea').first();
    await inputField.fill("kiyanna puLuvandha?");
    const output = await getSinhalaOutput(page);
    console.log("Pos_Fun_0024 - Output:", output);
    expect(output.length).toBeGreaterThan(0);
  });

});