import { expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

it("keeps Claude quantum learning scoped to the free connector", () => {
  const base = resolve(import.meta.dirname, "../connectors/claude/quantum-learning");
  const read = (file: string) => readFileSync(resolve(base, file), "utf8");
  const manifest = JSON.parse(read(".claude-plugin/plugin.json"));
  expect(manifest.name).toBe("rqm-quantum-learning");
  expect(manifest.version).toBe("1.0.1");
  expect(manifest.author).toEqual({ name: "RQM Technologies LLC", url: "https://www.rqmtechnologies.com/" });
  expect(manifest.homepage).toBe(manifest.author.url);
  expect(manifest.repository).toBe("https://github.com/RQM-Technologies-dev/rqm-relay-examples");
  expect(manifest.privacyPolicyUrl).toMatch(/^https:.*PRIVACY\.md$/);
  expect(manifest).not.toHaveProperty("mcpServers");
  expect(JSON.parse(read(".mcp.json")).mcpServers).toEqual({
    "resonant-quantum-mechanics": {
      type: "http",
      url: "https://jobs.rqmtechnologies.com/mcp/plugins/quantum/claude"
    }
  });
  const icon = readFileSync(resolve(base, manifest.icon));
  expect(icon.length).toBeLessThan(2_000_000);
  expect(icon.readUInt32BE(16)).toBe(icon.readUInt32BE(20));
  expect(icon.readUInt32BE(16)).toBeGreaterThanOrEqual(512);
  expect(icon.readUInt32BE(16)).toBeLessThanOrEqual(2048);
  expect(read("skills/quantum-learning/SKILL.md")).toContain("learn_quantum_gate_order");
  expect(readdirSync(base).sort()).toEqual([".claude-plugin", ".mcp.json", "LICENSE", "NOTICE", "README.md", "skills"]);
});
