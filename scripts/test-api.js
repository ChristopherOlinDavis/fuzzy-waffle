
const fs = require('fs');
const path = require('path');
// fetch is available globally in Node 18+

async function testApi() {
  const imagePath = "/Users/chris/.gemini/antigravity/brain/ed9392f1-8e47-43c0-8335-3221e40b1dde/test_icon_1767789427620.png";
  if (!fs.existsSync(imagePath)) {
    console.error("Test image not found at", imagePath);
    process.exit(1);
  }

  const formData = new FormData();
  const blob = new Blob([fs.readFileSync(imagePath)], { type: 'image/png' });
  formData.append('file', blob, 'test_icon.png');

  console.log("Sending request to http://localhost:3000/api/generate...");
  try {
    const response = await fetch('http://localhost:3000/api/generate', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      console.error("Error:", response.status, await response.text());
      process.exit(1);
    }

    console.log("Response OK. saving zip...");
    const buffer = await response.arrayBuffer();
    fs.writeFileSync('test_output.zip', Buffer.from(buffer));
    console.log("Saved test_output.zip");
  } catch (e) {
    console.error("Fetch failed:", e);
    process.exit(1);
  }
}

testApi();
