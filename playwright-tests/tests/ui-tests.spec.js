import { test, expect } from "@playwright/test";

test.describe("UI Tests", () => {

  test("Pos_UI_0001 - Real-time conversion", async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/", { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    const inputField = page.locator('textarea').first();
    const outputDiv = page.locator("div.h-80").first();
    
    // Type full sentence
    await inputField.fill("mama yanavaa");
    await page.waitForTimeout(3000);
    
    const output = await outputDiv.textContent().catch(() => "");
    console.log("Pos_UI_0001 - Output:", output.trim());
    
    // Verify output exists and contains expected text
    expect(output.trim().length).toBeGreaterThan(0);
    expect(output).toContain("මම");
    expect(output).toContain("යනවා");
  });

});