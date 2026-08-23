// .acode/publish.js

const path = require("path");
const fs = require("fs");
const readline = require("readline");
const { bundlePlugin, outputZipPath, pluginMeta } = require("./build.js");

const BASE_URL = "https://acode.app";
const LOGIN_API_URL = `${BASE_URL}/api/login`;
const PLUGIN_API_URL = `${BASE_URL}/api/plugin`;

/**
 * Interactive prompt helper for CLI input
 */
function promptInput(question, isPassword = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    if (isPassword) {
      process.stdout.write(question);
      let password = "";
      
      const onData = (char) => {
        char = char.toString("utf8");
        switch (char) {
          case "\n":
          case "\r":
          case "\u0004":
            process.stdin.removeListener("data", onData);
            break;
          case "\u0008":
          case "\x7f":
            if (password.length > 0) {
              password = password.slice(0, -1);
            }
            break;
          default:
            password += char;
            break;
        }
      };

      process.stdin.on("data", onData);
      rl.question("", () => {
        rl.close();
        console.log();
        resolve(password.trim());
      });
    } else {
      rl.question(question, (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    }
  });
}

/**
 * Helper to parse raw Set-Cookie headers into a valid Cookie header string and dictionary
 */
function parseCookies(response) {
  let rawCookies = [];
  if (typeof response.headers.getSetCookie === "function") {
    rawCookies = response.headers.getSetCookie();
  } else {
    const header = response.headers.get("set-cookie");
    if (header) rawCookies = [header];
  }

  const cookieMap = {};
  for (const raw of rawCookies) {
    const parts = raw.split(";");
    const [pair] = parts;
    const eqIdx = pair.indexOf("=");
    if (eqIdx !== -1) {
      const key = pair.slice(0, eqIdx).trim();
      const val = pair.slice(eqIdx + 1).trim();
      cookieMap[key] = val;
    }
  }

  const cookieHeader = Object.entries(cookieMap)
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");

  return { cookieMap, cookieHeader };
}

/**
 * Authenticate with Acode Account
 */
async function login(email, password) {
  try {
    console.log(`🔐 Authenticating as ${email}...`);
    const response = await fetch(LOGIN_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Origin": BASE_URL,
        "Referer": `${BASE_URL}/login`,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      },
      body: JSON.stringify({ email, password })
    });

    const responseBody = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error(`❌ Login failed [HTTP ${response.status}]:`, responseBody.message || responseBody);
      return null;
    }

    const { cookieMap, cookieHeader } = parseCookies(response);

    if (!cookieMap.token && !cookieHeader) {
      console.error("❌ Authentication succeeded but session cookies were missing.");
      return null;
    }

    // Extract CSRF token if present in cookies or payload
    const csrfToken =
      cookieMap["_csrf"] ||
      cookieMap["csrfToken"] ||
      cookieMap["xsrf-token"] ||
      cookieMap["XSRF-TOKEN"] ||
      responseBody.csrfToken ||
      responseBody.csrf ||
      cookieMap.token;

    console.log("✅ Authenticated successfully.");
    return { cookieHeader, csrfToken };
  } catch (error) {
    console.error("❌ Login error:", error.message);
    return null;
  }
}

/**
 * Upload the plugin zip to Acode Store
 */
async function upload(authSession) {
  console.log(`🚀 Uploading ${pluginMeta.id || pluginMeta.name} (v${pluginMeta.version}) to Acode...`);

  const fileBuffer = fs.readFileSync(outputZipPath);
  const blob = new Blob([fileBuffer], { type: "application/zip" });

  const formData = new FormData();
  formData.append("plugin", blob, path.basename(outputZipPath));

  const headers = {
    "Cookie": authSession.cookieHeader,
    "Origin": BASE_URL,
    "Referer": `${BASE_URL}/`,
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  };

  if (authSession.csrfToken) {
    headers["x-csrf-token"] = authSession.csrfToken;
    headers["x-xsrf-token"] = authSession.csrfToken;
  }

  try {
    const response = await fetch(PLUGIN_API_URL, {
      method: "PUT",
      headers: headers,
      body: formData
    });

    const result = await response.json().catch(() => ({}));

    if (response.ok) {
      console.log("🎉 Plugin published/updated successfully!");
      console.log(result);
    } else {
      console.error(`❌ Upload failed [HTTP ${response.status}]:`, result.message || result);
    }
  } catch (error) {
    console.error("❌ Upload execution error:", error.message);
  }
}

/**
 * Main publish pipeline
 */
async function publish() {
  console.log(`🔍 Checking package bundle: ${outputZipPath}`);

  if (!fs.existsSync(outputZipPath)) {
    console.log("⚠️ Bundle not found in dist/. Generating fresh build...");
    await bundlePlugin();
  }

  let email = process.env.ACODE_EMAIL;
  let password = process.env.ACODE_PASSWORD;

  if (!email) {
    email = await promptInput("📧 Enter your Acode account email: ");
  }
  if (!password) {
    password = await promptInput("🔑 Enter your Acode account password: ", true);
  }

  if (!email || !password) {
    console.error("❌ Error: Both email and password are required to publish.");
    process.exit(1);
  }

  const authSession = await login(email, password);
  if (authSession) {
    await upload(authSession);
  } else {
    process.exit(1);
  }
}

publish();