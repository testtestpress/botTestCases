import selectors from "../../../config/selectors.js";
import config from "../../../config/config.js";

export default async function Accessibility_Check_Screen_Readers(page) {
  console.log("> Accessibility Check for Screen Readers");
  await page.goto(config.baseUrl, { waitUntil: "networkidle2" });

  // Check for aria-label or aria-describedby on username and password fields
  const usernameAria = await page.$eval(selectors.usernameField, el => el.getAttribute('aria-label') || el.getAttribute('aria-describedby'));
  const passwordAria = await page.$eval(selectors.passwordField, el => el.getAttribute('aria-label') || el.getAttribute('aria-describedby'));

  if (usernameAria && passwordAria) {
    console.log("  - ✅ Username and Password fields have accessibility attributes.");
  } else {
    console.log("  - ❌ Accessibility attributes missing on fields.");
  }
}