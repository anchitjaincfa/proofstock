import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
test("Trust Studio labels fixtures as fictional",()=>assert.match(fs.readFileSync("app/trust/page.tsx","utf8"),/Fictional demo/));
test("Trust Standard rejects truth-oracle framing",()=>assert.match(fs.readFileSync("docs/TRUST_STANDARD.md","utf8"),/not a truth oracle/i));
test("feature truth is conspicuous",()=>assert.match(fs.readFileSync("FEATURE_STATUS.md","utf8"),/fictional demonstration/i));
test("publication gate includes blocking evidence",()=>assert.match(fs.readFileSync("components/trust-studio/trust-studio.tsx","utf8"),/status==='blocked'/));
