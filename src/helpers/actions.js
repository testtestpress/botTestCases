export async function click(page, selector) {
  await page.waitForSelector(selector);
  await page.click(selector);
}

export async function typeText(page, selector, text) {
  await page.waitForSelector(selector);
  await page.click(selector, { clickCount: 3 });
  await page.type(selector, text);
}

//Sleep for a given number of milliseconds
export async function sleep(ms) {
return new Promise(resolve => setTimeout(resolve, ms));
}

//bypass recaptcha in test environment
  export async function RecaptchaDisabled(page) {
    // wait for the reCAPTCHA anchor iframe to load
      await page.waitForSelector('iframe[src*="api2/anchor"]', { visible: true, timeout: 10000 });
  
    // find the frame that contains the checkbox
    const recaptchaFrame = page.frames().find(frame => frame.url().includes("api2/anchor"));
    if (!recaptchaFrame) throw new Error("reCAPTCHA anchor frame not found");
  
    // click the checkbox inside that frame
    const checkbox = await recaptchaFrame.$("#recaptcha-anchor");
    await checkbox.click({ delay: 50 });
  
    // wait for the g-recaptcha-response textarea to be populated (token present)
    await page.waitForFunction(() => {
      const el = document.querySelector('textarea[name="g-recaptcha-response"]');
      return el && el.value && el.value.length > 0;
    }, { timeout: 10000 });
  
    // wait until login button becomes enabled (use waitForFunction instead of non-existent waitUntil)
    await page.waitForFunction(
      selector => {
        const btn = document.querySelector(selector);
        return btn && !btn.disabled;
      },
      { timeout: 10000 },
      selectors.loginButton
    );
  }