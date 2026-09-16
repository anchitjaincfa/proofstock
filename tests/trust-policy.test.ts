import { describe,expect,it } from "vitest";
type Check={status:"ready"|"review"|"blocked"};
const canPublish=(checks:Check[],attested:boolean,redacted:boolean)=>attested&&redacted&&!checks.some(c=>c.status==="blocked");
describe("receipt publication gate",()=>{it("blocks missing rights",()=>expect(canPublish([{status:"blocked"}],true,true)).toBe(false));it("blocks missing attestation",()=>expect(canPublish([{status:"ready"}],false,true)).toBe(false));it("blocks unsafe public fields",()=>expect(canPublish([{status:"ready"}],true,false)).toBe(false));it("allows a complete demo checklist",()=>expect(canPublish([{status:"ready"},{status:"review"}],true,true)).toBe(true));});
