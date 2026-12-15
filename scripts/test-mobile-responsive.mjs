import { spawn } from "node:child_process";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9223;

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function run() {
  console.log("=== Launching Chrome in mobile viewport (375x812) ===");
  const chrome = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    "--headless=new",
    "--window-size=375,812",
    "--no-first-run",
    "--no-default-browser-check",
    "--user-data-dir=C:\\Users\\pendi\\AppData\\Local\\Temp\\chrome-debug-mobile",
  ]);

  try {
    let wsUrl = null;
    for (let i = 0; i < 20; i++) {
      await sleep(300);
      try {
        const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
        if (res.ok) {
          const list = await res.json();
          const page = list.find((p) => p.type === "page");
          if (page && page.webSocketDebuggerUrl) {
            wsUrl = page.webSocketDebuggerUrl;
            break;
          }
        }
      } catch (e) {
        // waiting for chrome to spin up
      }
    }

    if (!wsUrl) {
      throw new Error("Could not connect to Chrome debugging port");
    }

    const ws = new WebSocket(wsUrl);
    let msgId = 1;
    const pending = new Map();

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        const { resolve, reject } = pending.get(data.id);
        pending.delete(data.id);
        if (data.error) reject(data.error);
        else resolve(data.result);
      }
    };

    await new Promise((resolve) => ws.onopen = resolve);

    const send = (method, params = {}) => {
      const id = msgId++;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    };

    // Emulate iPhone / Mobile Device (375x812)
    await send("Emulation.setDeviceMetricsOverride", {
      width: 375,
      height: 812,
      deviceScaleFactor: 3,
      mobile: true,
    });

    await send("Page.enable");
    await send("Page.navigate", { url: "http://localhost:3000" });

    // Wait for page load and hydration
    await sleep(2500);

    // Scroll through the page to trigger all in-view animations and layout calculations
    await send("Runtime.evaluate", {
      expression: `(async () => {
        const totalHeight = document.documentElement.scrollHeight;
        const step = 400;
        for (let y = 0; y < totalHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 80));
        }
        window.scrollTo(0, 0);
      })()`,
      awaitPromise: true,
    });
    await sleep(500);

    // Evaluate responsiveness and overflow
    const evalResult = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const windowWidth = window.innerWidth;
        const scrollWidth = document.documentElement.scrollWidth;
        const bodyScrollWidth = document.body.scrollWidth;

        // Check horizontal overflow
        const hasHorizontalScroll = scrollWidth > windowWidth || bodyScrollWidth > windowWidth;

        // Check for overflowing elements
        const overflowing = [];
        const allElements = document.querySelectorAll('*');
        for (const el of allElements) {
          // Ignore script, style, SVG path/defs/head
          if (['SCRIPT', 'STYLE', 'HEAD', 'PATH', 'DEFS', 'HTML', 'BODY'].includes(el.tagName)) continue;
          const rect = el.getBoundingClientRect();
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
          // Ignore ambient pointer-events-none background blur or canvas
          if (style.pointerEvents === 'none' && (el.className.includes('blur') || el.tagName === 'CANVAS')) continue;

          if (rect.width > windowWidth + 2) {
            overflowing.push({
              tag: el.tagName,
              id: el.id,
              className: el.className ? String(el.className).slice(0, 80) : '',
              width: Math.round(rect.width),
              overflow: Math.round(rect.width - windowWidth),
              textSnippet: (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 50)
            });
          }
        }

        // Check mobile navigation menu button
        const mobileMenuButton = document.querySelector('[data-mobile-menu-button], button[aria-label*="menu" i], button[aria-expanded]');
        const hasMobileMenu = !!mobileMenuButton;

        return {
          windowWidth,
          scrollWidth,
          bodyScrollWidth,
          hasHorizontalScroll,
          overflowingCount: overflowing.length,
          overflowingElements: overflowing.slice(0, 10),
          hasMobileMenu,
        };
      })()`,
    });

    const metrics = evalResult.result.value;
    console.log("\n--- Responsiveness Test Results (Viewport: 375px) ---");
    console.log(`Window Width: ${metrics.windowWidth}px`);
    console.log(`Document Scroll Width: ${metrics.scrollWidth}px`);
    console.log(`Body Scroll Width: ${metrics.bodyScrollWidth}px`);
    console.log(`Has Horizontal Overflow: ${metrics.hasHorizontalScroll}`);
    console.log(`Mobile Menu Button Present: ${metrics.hasMobileMenu}`);
    console.log(`Elements with width > 375px: ${metrics.overflowingCount}`);

    if (metrics.overflowingElements.length > 0) {
      console.log("\nTop overflowing elements:");
      metrics.overflowingElements.forEach((el, i) => {
        console.log(` [${i + 1}] <${el.tag}> width=${el.width}px (+${el.overflow}px) class="${el.className}" text="${el.textSnippet}"`);
      });
    }

    ws.close();
    chrome.kill();

    // Assertion criteria for responsive mobile:
    const failures = [];
    if (metrics.hasHorizontalScroll) {
      failures.push(`Horizontal overflow detected! Page scrollWidth (${metrics.scrollWidth}px) exceeds viewport (${metrics.windowWidth}px).`);
    }
    if (metrics.overflowingCount > 0) {
      failures.push(`${metrics.overflowingCount} element(s) exceed mobile viewport width of ${metrics.windowWidth}px.`);
    }
    if (!metrics.hasMobileMenu) {
      failures.push("No responsive mobile menu navigation found (Navbar is missing mobile menu button/drawer).");
    }

    if (failures.length > 0) {
      console.error("\n❌ RESPONSIVE TEST FAILED:");
      failures.forEach((f) => console.error(" - " + f));
      process.exit(1);
    } else {
      console.log("\n✅ ALL RESPONSIVE TESTS PASSED: Clean mobile layout with no overflow and responsive navigation.");
      process.exit(0);
    }
  } catch (err) {
    console.error("Test execution failed:", err);
    chrome.kill();
    process.exit(1);
  }
}

run();
