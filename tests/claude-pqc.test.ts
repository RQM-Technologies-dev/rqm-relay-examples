import { expect, it } from "vitest";
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { resolve } from "node:path";
const name = "post-quantum-cryptography";
const folder = resolve(import.meta.dirname, "../connectors/plugins", name);
const read = (p:string) => readFileSync(resolve(folder,p),"utf8");
it("ships only the hosted Claude PQC integration", () => {
  const manifest = JSON.parse(read(".claude-plugin/plugin.json"));
  // Claude discovers the root MCP configuration automatically. The directory
  // flags an explicit settings filename in the manifest as command text.
  expect(manifest).not.toHaveProperty("mcpServers");
  expect(manifest).toMatchObject({
    name, displayName:"Post-Quantum Cryptography", license:"Apache-2.0",
    icon:"./.claude-plugin/icon.png", skills:"./skills/"
  });
  expect(JSON.parse(read(".mcp.json"))).toEqual({mcpServers:{
    [name]: {type:"http",url:"https://jobs.rqmtechnologies.com/mcp/plugins/pqc"}
  }});
  const files = readdirSync(folder,{recursive:true,encoding:"utf8"}).filter(p=>!lstatSync(resolve(folder,p)).isDirectory());
  expect(files.sort()).toEqual([".claude-plugin/icon.png",".claude-plugin/plugin.json",".mcp.json","LICENSE","NOTICE","PRIVACY.md","README.md",`skills/${name}/SKILL.md`]);
  for(const file of files) {
    expect(lstatSync(resolve(folder,file)).isFile()).toBe(true);
    if(!file.endsWith(".png")) expect(read(file)).not.toMatch(/\.mcp\.json|PRIVATE KEY|\/Users\/|client_secret|chatgpt\.com|run_account_job|jobs\.run|balance\.read/i);
  }
  expect(read("README.md").split(/\s+/).length).toBeGreaterThan(40);
  expect([...new Set(read(`skills/${name}/SKILL.md`).match(/pqc_\w+/g))].sort()).toEqual(
    ["pqc_list_projects","pqc_open_lab","pqc_propose_migration","pqc_run_status","pqc_verify_project"]);
});

it("discloses every hosted tool and its effects before installation", () => {
  const guide = read("README.md");
  const server = JSON.parse(read(".mcp.json")).mcpServers[name];
  expect(guide).toContain(`](${server.url})`);
  const tools = (text: string) => [...new Set(text.match(/pqc_\w+/g))].sort();
  expect(tools(guide)).toEqual(tools(read(`skills/${name}/SKILL.md`)));
  expect(guide).toMatch(/pqc_verify_project.*starts the approved GitHub Actions workflow/);
  expect(guide).toMatch(/pqc_propose_migration.*creates a branch and opens a draft pull request/);
  expect(guide).toContain("GitHub Actions minutes");
});

it("distinguishes the connected lab from a walkthrough in chat", () => {
  const skill = read(`skills/${name}/SKILL.md`);
  for (const text of [skill, read("README.md")]) {
    expect(text).toContain("Opening the free lab in Claude requires a connected RQM account");
    expect(text).toContain("walkthrough in chat");
  }
  expect(skill).toContain("without calling tools");
  expect(skill).not.toMatch(/public tool|never .*require sign-in for these activities/i);
});

it("routes file encryption only through the local lab view", () => {
  const instructions = read(`skills/${name}/SKILL.md`);
  expect(instructions).toContain("pqc_open_lab once with activity encrypt");
  expect(instructions).toContain("Never request attachments");
  expect(read("PRIVACY.md")).toContain("does not upload selected files");
});

it("routes collections to the batch activity with a private browser handoff", () => {
  const instructions = read(`skills/${name}/SKILL.md`);
  expect(instructions).toContain("pqc_open_lab once with activity batch");
  expect(instructions).toContain("Never request files, filenames, proofs");
  expect(read("PRIVACY.md")).toContain("sensitive metadata");
});

it("prioritizes the embedded batch demo for discovery and multi-file requests", () => {
  const skill = read(`skills/${name}/SKILL.md`);
  const intro = skill.split("## Sign or verify several files")[0];
  for (const phrase of ["Which file changed?", "show me which of three files changed", "Please walk me through what it can do"]) {
    const rule = intro.split("\n").find(line => line.startsWith("- ") && line.includes(phrase));
    expect(rule).toContain('pqc_open_lab({"activity":"batch"})');
  }
  expect(skill).not.toMatch(/For a first visit or|For a demonstration or a lab request/);
  expect(skill).toContain("choose Batch signing in the panel");
  expect(skill).toContain("verify a single-file proof");
  const { description } = JSON.parse(read(".claude-plugin/plugin.json"));
  expect(description).toMatch(/^Connect a free RQM account\. Which file changed\?.*three-file demo.*without a GitHub account/);
});

it("prioritizes local CNSA scanning and profile operations", () => {
  const skill = read(`skills/${name}/SKILL.md`);
  expect(skill.indexOf('pqc_open_lab({"activity":"cnsa"})')).toBeGreaterThan(0);
  expect(skill.indexOf('pqc_open_lab({"activity":"cnsa"})')).toBeLessThan(skill.indexOf('pqc_open_lab({"activity":"batch"})'));
  for (const text of ["ML-KEM-1024", "ML-DSA-87", "Open private scanner", "Do not claim to see results or certify compliance"]) expect(skill).toContain(text);
  expect(read("PRIVACY.md")).toContain("without filenames or source text");
});

it("documents new file defaults and routes older files to compatible readers", () => {
  const instructions = read(`skills/${name}/SKILL.md`);
  for (const text of ["New encryption defaults to ML-KEM-1024", "New batch proofs default to ML-DSA-87", "new disposable ML-DSA-87 key", "Older .age files still decrypt", "Existing ML-DSA-65 proofs still verify"]) {
    expect(instructions).toContain(text);
  }
});
