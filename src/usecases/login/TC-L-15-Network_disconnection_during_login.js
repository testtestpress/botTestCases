import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Network_Disconnection_During_Login(page) {
  console.log("> Network Disconnection During Login");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  await typeText(page, selectors.usernameField, config.CorrectUsername, { delay: 200 });
  await typeText(page, selectors.passwordField, config.CorrectPassword, { delay: 200 });

  // Simulate network offline before clicking login
  await page.setOfflineMode(true);
  await click(page, selectors.loginButton);

  // Wait and check for network error message
  await sleep(2000);
  await page.setOfflineMode(false);

  // Try to capture any error message shown
  let errorMsg = "";
  try {
    await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
    errorMsg = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
  } catch (e) {
    errorMsg = "No frontend error message found.";
  }
  console.log("  - Network error message:", errorMsg);
}