import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Case_Sensitivity_Check(page) {
  console.log("> Case Sensitivity Check");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  // Use correct username but with different case
  const username = config.CorrectUsername.toUpperCase();
  await typeText(page, selectors.usernameField, username, { delay: 200 });
  await typeText(page, selectors.passwordField, config.CorrectPassword, { delay: 200 });
  await click(page, selectors.loginButton);

  await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
  const alertText = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
  console.log("  - Login error message:", alertText);
}