import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Multiple_Invalid_Attempts(page) {
  console.log("> Force Multiple Invalid Login Attempts");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  for (let i = 1; i <= 5; i++) {
    console.log(`  - Attempt ${i}`);
    await typeText(page, selectors.usernameField, "invalid@example.com", { delay: 100 });
    await typeText(page, selectors.passwordField, "wrongPassword", { delay: 100 });
    await click(page, selectors.loginButton);
    await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
    const alertText = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
    console.log(`    - Error message: ${alertText}`);
    await sleep(1000);
    // Optionally clear fields if needed
    await page.evaluate((userSel, passSel) => {
      document.querySelector(userSel).value = "";
      document.querySelector(passSel).value = "";
    }, selectors.usernameField, selectors.passwordField);
  }
}