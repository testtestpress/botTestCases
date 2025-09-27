import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";
import { click, typeText, sleep } from "../../helpers/actions.js";

export default async function Special_Characters_In_Password(page) {
  console.log("> Special Characters in Password");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  const specialPassword = "!@#$%^&*()_+-=[]{}|;':,.<>/?";
  await typeText(page, selectors.usernameField, config.CorrectUsername, { delay: 200 });
  await typeText(page, selectors.passwordField, specialPassword, { delay: 200 });
  await click(page, selectors.loginButton);

  await page.waitForSelector(selectors.loginErrorMessage, { timeout: 5000 });
  const alertText = await page.$eval(selectors.loginErrorMessage, el => el.textContent.trim());
  console.log("  - Login error message:", alertText);
}