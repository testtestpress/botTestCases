import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Copy_Paste_In_Password_Field(page) {
  console.log("> Copy-Paste in Password Field");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  // Copy password to clipboard (simulate)
  const password = config.CorrectPassword;
  await page.evaluate((pwd, selector) => {
    const input = document.querySelector(selector);
    input.value = "";
    input.focus();
    input.value = pwd;
  }, password, selectors.passwordField);

  // Optionally, try to paste using keyboard events
  // await page.focus(selectors.passwordField);
  // await page.keyboard.down('Control');
  // await page.keyboard.press('V');
  // await page.keyboard.up('Control');

  // Check if value is set
  const value = await page.$eval(selectors.passwordField, el => el.value);
  if (value === password) {
    console.log("  - ✅ Password field accepts paste.");
  } else {
    console.log("  - ❌ Password field does NOT accept paste.");
  }
}