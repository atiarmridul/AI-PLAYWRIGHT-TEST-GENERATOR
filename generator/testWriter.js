const fs = require("fs");
const path = require("path");

function writeTest(code) {
  const cleaned = code
    .replace(/```typescript/g, "")
    .replace(/```/g, "")
    .replace(/^\s*Here.*$/gm, "")
    .trim();

  const filePath = path.join(
    __dirname,
    "../tests/generated/ai-generated.spec.ts"
  );

  fs.writeFileSync(filePath, cleaned);

  console.log("AI test saved to:", filePath);
}

module.exports = { writeTest };