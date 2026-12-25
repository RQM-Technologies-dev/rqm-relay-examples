import { createHash } from "node:crypto";
import { readFileSync, existsSync, readdirSync, lstatSync } from "node:fs";
import { resolve, relative } from "node:path";
import { describe, it, expect } from "vitest";
const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");
const json = (path: string) => JSON.parse(read(path));
const brands = ["resonant-quantum-mechanics", "waveengine", "robotics-lab"];
describe("portable product package release", () => {
  it("retains the existing Cursor plugin and resolves every new marketplace source", () => {
    const entries = json(".cursor-plugin/marketplace.json").plugins;
    expect(entries.some((entry: {name: string}) => entry.name === "rqm-jobs")).toBe(true);
    expect(entries.some((entry: {name: string}) => entry.name === "robotics-lab")).toBe(true);
    expect(new Set(entries.map((entry: {name: string}) => entry.name)).size).toBe(entries.length);
    for (const name of brands) {
      const entry = entries.find((entry: {name: string}) => entry.name === name);
      if (name === "robotics-lab") {
        const archive = "connectors/plugins/robotics-lab";
        const files = [".claude-plugin/plugin.json", "LICENSE", "NOTICE", "PRIVACY.md", "README.md"];
        expect(readdirSync(resolve(root, archive)).sort()).toEqual([".claude-plugin", ...files.slice(1)]);
        expect(lstatSync(resolve(root, archive, ".claude-plugin")).isDirectory()).toBe(true);
        expect(readdirSync(resolve(root, archive, ".claude-plugin"))).toEqual(["plugin.json"]);
        for (const file of files) {
          const stat = lstatSync(resolve(root, archive, file));
          expect(stat.isFile()).toBe(true);
          expect(stat.mode & 0o111).toBe(0);
        }
        const manifest = json(archive + "/.claude-plugin/plugin.json");
        expect(Object.keys(manifest).sort()).toEqual(["author", "description", "license", "name", "privacyPolicyUrl", "repository", "version"]);
        expect(manifest.description).toContain("Retired");
      } else {
        expect(existsSync(resolve(root, "connectors/plugins", name))).toBe(false);
      }
      expect(entry.source).toBe(`connectors/cursor-plugins/${name}`);
      expect(existsSync(resolve(root, entry.source, ".cursor-plugin/plugin.json"))).toBe(true);
    }
  });
  it.each(brands)("%s packages Cursor with valid local assets and a credential-free discovery connection", (name) => {
    const base = `connectors/cursor-plugins/${name}`;
    const cursor = json(`${base}/.cursor-plugin/plugin.json`);
    expect(cursor.name).toBe(name);
    expect(cursor.license).toBe("Apache-2.0");
    expect(existsSync(resolve(root, base, ".claude-plugin"))).toBe(false);
    expect(existsSync(resolve(root, base, ".mcp.json"))).toBe(false);
    for (const component of [cursor.mcpServers, cursor.skills, ...(cursor.logo ? [cursor.logo] : [])]) {
      const target = resolve(root, base, component);
      expect(relative(resolve(root, base), target).startsWith("..")).toBe(false);
      expect(existsSync(target)).toBe(true);
    }
    const config = json(`${base}/mcp.json`);
    const product = name === "waveengine" ? "wave" : name === "robotics-lab" ? "robotics" : "quantum";
    const endpoint = `https://jobs.rqmtechnologies.com/mcp/plugins/${product}`;
    expect(Object.keys(config.mcpServers)).toEqual([name]);
    expect(config.mcpServers[name].url).toBe(product === "quantum" ? `${endpoint}/cursor` : endpoint);
    expect(config.mcpServers[name].auth.CLIENT_ID).toBe(`rqm-cursor-${product}`);
    expect(config.mcpServers[name].auth.CLIENT_SECRET).toBeUndefined();
    expect(read(`${base}/LICENSE`)).toContain("Apache License");
    expect(read(`${base}/NOTICE`)).toContain("this plugin folder only");
    const listing = json(`${base}/listing.json`);
    const skill = read(`${base}/${cursor.skills}/${name}/SKILL.md`);
    expect(skill).toContain(`product: ${listing.product}`);
    expect(skill).not.toContain("run_buyer_job");
    expect(read(`${base}/README.md`).split(/\s+/).length).toBeGreaterThan(40);
  });
});

describe("ChatGPT portable candidates", () => {
  it.each(brands)("%s has a distinct credential-free product connection and matching skill", (name) => {
    const base = `connectors/chatgpt/${name}`;
    const product = name === "waveengine" ? "wave" : name === "robotics-lab" ? "robotics" : "quantum";
    expect(json(`${base}/plugin.json`).name).toBe(name);
    expect(json(`${base}/mcp.json`).mcpServers).toEqual({[name]: {type:"streamable-http",url:`https://jobs.rqmtechnologies.com/mcp/plugins/${product}`}});
    const skill = read(`${base}/skills/${name}/SKILL.md`);
    expect(skill).toContain(`product: ${product}`);
    expect(skill).toContain(`name: ${name}`);
    if (name === "resonant-quantum-mechanics") {
      expect(skill).toContain("learn_quantum_circuit");
      expect(skill).toContain("Never call a prepaid operation");
      expect(read(`${base}/skills/run-quantum-hardware/SKILL.md`)).toContain("quote_hardware_execution");
      expect(read(`${base}/README.md`)).toContain("two distinct workflows");
    } else {
      expect(skill).toContain("returned buyer `service_id`");
      expect(read(`${base}/README.md`)).toContain("not a registered ChatGPT app");
    }
    expect(existsSync(resolve(root, base, ".app.json"))).toBe(false);
  });
});


describe("approved Robotics branding", () => {
  it("keeps Cursor and ChatGPT references on identical approved PNG bytes", () => {
    const filename = "robotics-d94a234335751083.png";
    const local = `assets/${filename}`;
    const remote = `https://jobs.rqmtechnologies.com/assets/branding/${filename}`;
    const plugin = "connectors/cursor-plugins/robotics-lab";
    const chatgpt = "connectors/chatgpt/robotics-lab";
    expect(json(`${plugin}/.cursor-plugin/plugin.json`).logo).toBe(`./${local}`);
    expect(json(`${chatgpt}/plugin.json`).extensions["com.rqmtechnologies.branding"]).toEqual({icon:local,iconUrl:remote});
    expect(json(`${plugin}/listing.json`).icon_url).toBe(remote);
    for (const base of [plugin,chatgpt]) {
      const bytes = readFileSync(resolve(root,base,local));
      expect(createHash("sha256").update(bytes).digest("hex")).toBe("d94a23433575108391242b81d9a494e9aa1c4dbfc13e10ac36f0e3df20f1fa88");
      expect(bytes.subarray(0,8).toString("hex")).toBe("89504e470d0a1a0a");
      expect(bytes.readUInt32BE(16)).toBe(1254);
      expect(bytes.readUInt32BE(20)).toBe(1254);
    }
  });
});

describe('Quantum 0.3.3 review boundaries', () => {
  it('aligns package versions, named execution and honest Cloud status', () => {
    const base = 'connectors/cursor-plugins/resonant-quantum-mechanics';
    for (const file of ['.cursor-plugin/plugin.json', 'listing.json'])
      expect(json(`${base}/${file}`).version).toBe('0.3.3');
    expect(json(`${base}/.cursor-plugin/plugin.json`).skills).toBe('./cursor-skills/');
    const guide = read(`${base}/README.md`);
    expect(guide).toContain('52 tools');
    expect(guide).toContain('20 named');
    expect(guide).toContain('actual Cursor web Chat');
    expect(guide).toContain('fresh-account onboarding');
    expect(guide).toContain('receipt remains unconfirmed');
    expect(guide).toContain('connector for free');
    const reviewer = read(`${base}/REVIEWER.md`);
    expect(reviewer).toContain('quantum_openqasm3_preflight_v1');
    expect(reviewer).not.toContain('"capability_id"');
    expect(reviewer).not.toContain('`run_account_job`');
  });
});
