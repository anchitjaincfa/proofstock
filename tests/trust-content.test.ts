import { describe,expect,it } from "vitest";
import fs from "node:fs"; import path from "node:path";
const read=(p:string)=>fs.readFileSync(path.join(process.cwd(),p),"utf8");
describe("trust content safeguards",()=>{it("labels Trust Studio as fictional",()=>expect(read("app/trust/page.tsx")).toMatch(/Fictional demo/));it("documents receipt limitations",()=>expect(read("docs/TRUST_STANDARD.md")).toMatch(/not a truth oracle/i));it("keeps feature truth visible",()=>expect(read("FEATURE_STATUS.md")).toMatch(/fictional demonstration/i));});
