const fs = require("fs");
const path = require("path");

// This is a placeholder as reading GLB in Node.js requires a parser like gltf-pipeline or similar.
// Since I don't have those easily available, I'll try to find strings in the binary file that look like node names.

const filePath = "d:/AIML/portfolio/public/models/source/asus_rog_flow_x16.glb";

try {
  const data = fs.readFileSync(filePath);
  const text = data.toString("utf8");
  // Look for patterns that might be node names
  const matches = text.match(/[A-Za-z0-9_]{3,30}/g);
  if (matches) {
    console.log("Potential Node Names:");
    const uniqueMatches = [...new Set(matches)].filter(
      (m) => !["glTF", "JSON", "BIN"].includes(m),
    );
    console.log(uniqueMatches.slice(0, 100).join(", "));
  }
} catch (err) {
  console.error(err);
}
