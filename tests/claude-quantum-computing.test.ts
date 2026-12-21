import { expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const base = resolve(import.meta.dirname, "../connectors/claude/quantum-computing");
const read = (name: string) => readFileSync(resolve(base, name), "utf8");

it("packages the shared Claude quantum endpoint without embedded credentials", () => {
  const manifest = JSON.parse(read(".claude-plugin/plugin.json"));
  expect(manifest).toMatchObject({
    name: "rqm-quantum-computing", version: "1.1.6",
    displayName: "RQM Quantum Computing",
    repository: "https://github.com/RQM-Technologies-dev/rqm-relay-examples",
    author: { name: "RQM Technologies LLC" }
  });
  expect(manifest.privacyPolicyUrl).toMatch(/quantum-computing\/PRIVACY\.md$/);
  expect(manifest).not.toHaveProperty("mcpServers");
  expect(JSON.parse(read(".mcp.json"))).toEqual({mcpServers: {
    "resonant-quantum-mechanics": { type: "http", url: "https://jobs.rqmtechnologies.com/mcp/plugins/quantum" }
  }});
  expect(readdirSync(base).sort()).toEqual([".claude-plugin", ".mcp.json", "LICENSE", "NOTICE", "PRIVACY.md", "README.md", "skills"]);
  const icon = readFileSync(resolve(base, manifest.icon));
  expect(icon.length).toBeLessThan(2_000_000);
  expect([icon.readUInt32BE(16), icon.readUInt32BE(20)]).toEqual([512,512]);
});

it("documents named operations, explicit approvals and charge-safe recovery", () => {
  const software = read("skills/quantum-computing/SKILL.md");
  const hardware = read("skills/quantum-hardware/SKILL.md");
  for (const phrase of ["operation_tools", "explicit user approval", "max_total_price", "list_account_jobs", "get_account_job"])
    expect(software).toContain(phrase);
  for (const skill of [software, hardware]) {
    expect(skill).toContain("Create free RQM account");
    expect(skill).toContain("secure RQM account approval link returned by the tool");
    expect(skill).not.toMatch(/approve_spending|show_run_button/);
  }
  expect(software).not.toContain("run_account_job");
  for (const phrase of ["price-only", "explicit approval of the exact fresh quote", "approved_quote_sha256", "approved_maximum_charge", "get_settled_hardware_result", "can settle", "Never create a replacement purchase"])
    expect(hardware).toContain(phrase);
});

it("keeps the privacy notice address-free and preserves approval and retention disclosures", () => {
  const notice = read("PRIVACY.md");
  expect(notice).not.toMatch(/@|https?:\/\/|www\.|\]\s*\(|\b[a-z0-9-]+\.[a-z]{2,}\b/i);
  for (const phrase of [
    "Contact section of the RQM Technologies website",
    "Retention can exceed 30 days",
    "delivery or recovery can settle an existing charge",
    "A random link reference alone cannot approve a request",
    "Approval expires within five minutes and applies to one matching request",
    "Pending inputs are cleared on approval"
  ]) expect(notice).toContain(phrase);
});

it("discloses data transfers and paid actions before installation", () => {
  const { description } = JSON.parse(read(".claude-plugin/plugin.json"));
  for (const phrase of ["send your inputs", "submit paid jobs with your approval", "charge prepaid credits", "request cancellation"])
    expect(description).toContain(phrase);
  for (const phrase of ["selected hardware provider", "settle an existing charge", "separately billed runs", "Cancellation and refunds"])
    expect(read("README.md")).toContain(phrase);
});
