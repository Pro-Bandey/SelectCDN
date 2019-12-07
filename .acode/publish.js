const path = require("path");
const fs = require("fs");
const readline = require("readline");
const { bundlePlugin, outputZipPath, pluginMeta } = require("./build.js");

const PUBLISH_API_URL = process.env.ACODE_API_URL || "https://api.acode.app/plugin/publish";

function promptInput(question, isPassword = false) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function publish() {
  console.log(`🔍 Checking package bundle: ${outputZipPath}`);

  if (!fs.existsSync(outputZipPath)) {
    console.log("⚠️ Bundle not found in dist/. Generating fresh build...");
    await bundlePlugin();
  }

  let token = process.env.ACODE_TOKEN;
  if (!token) {
    token = await promptInput("🔑 Enter your Acode Publisher Token / API Key: ");
  }

  if (!token) {
    console.error("❌ Error: Acode authentication token is required.");
    process.exit(1);
  }

  console.log(`🚀 Uploading ${pluginMeta.id || pluginMeta.name} (v${pluginMeta.version}) to Acode Plugin Store...`);

  const fileBuffer = fs.readFileSync(outputZipPath);
  const blob = new Blob([fileBuffer], { type: "application/zip" });

  const formData = new FormData();
  formData.append("file", blob, path.basename(outputZipPath));
  formData.append("id", pluginMeta.id);
  formData.append("version", pluginMeta.version);

  try {
    const response = await fetch(PUBLISH_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    const result = await response.json().catch(() => ({}));

    if (response.ok) {
      console.log("🎉 Plugin published/updated successfully!");
      console.log(result);
    } else {
      console.error(`❌ Publish failed [HTTP ${response.status}]:`, result.message || result);
    }
  } catch (error) {
    console.error("❌ Network / Publish execution error:", error.message);
  }
}

publish();