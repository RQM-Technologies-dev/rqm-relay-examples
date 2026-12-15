import { expect, it } from "vitest";
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { resolve } from "node:path";
const name = "post-quantum-cryptography";
const folder = resolve(import.meta.dirname, "../connectors/plugins", name);
const read = (p:string) => readFileSync(resolve(folder,p),"utf8");
it("ships only the hosted Claude PQC integration", () => {
  expect(JSON.parse(read(".claude-plugin/plugin.json"))).toMatchObject({
    name, displayName:"Post-Quantum Cryptography", license:"Apache-2.0",
    icon:"./.claude-plugin/icon.png", skills:"./skills/", mcpServers:"./.mcp.json"
  });
  expect(JSON.parse(read(".mcp.json"))).toEqual({mcpServers:{
    [name]: {type:"http",url:"https://jobs.rqmtechnologies.com/mcp/plugins/pqc"}
  }});
  const files = readdirSync(folder,{recursive:true,encoding:"utf8"}).filter(p=>!lstatSync(resolve(folder,p)).isDirectory());
  expect(files.sort()).toEqual([".claude-plugin/icon.png",".claude-plugin/plugin.json",".mcp.json","LICENSE","NOTICE","PRIVACY.md","README.md",`skills/${name}/SKILL.md`]);
  for(const file of files) {
    expect(lstatSync(resolve(folder,file)).isFile()).toBe(true);
    if(!file.endsWith(".png")) expect(read(file)).not.toMatch(/PRIVATE KEY|\/Users\/|client_secret|chatgpt\.com|run_account_job|jobs\.run|balance\.read/i);
  }
  expect(read("README.md").split(/\s+/).length).toBeGreaterThan(40);
  expect([...new Set(read(`skills/${name}/SKILL.md`).match(/pqc_\w+/g))].sort()).toEqual(
    ["pqc_list_projects","pqc_propose_migration","pqc_run_status","pqc_verify_project"]);
});
