import { createHash } from "node:crypto";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, relative } from "node:path";
import { describe, it, expect } from "vitest";
const root = resolve(import.meta.dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");
const json = (path: string) => JSON.parse(read(path));
const cursorRoot = (name: string) => name === "robotics-lab" ? "connectors/cursor/robotics-lab" : `connectors/plugins/${name}`;
const brands = ["resonant-quantum-mechanics", "waveengine", "robotics-lab"];
describe("portable product package release", () => {
  it("keeps Claude sensor guidance on the declared hosted service", () => {
    const base = "connectors/plugins/robotics-lab";
    const docs = ["README.md", ...readdirSync(resolve(root, base, "skills")).map(skill => "skills/" + skill + "/SKILL.md")];
    for (const file of docs) {
      expect(read(base + "/" + file), file).not.toMatch(/list_local_devices|get_local_device_capabilities|observe_local_device|local (?:stdio|MCP)|download the optional bridge/i);
    }
    const sensor = read(base + "/skills/connect-robot-sensors/SKILL.md");
    const contract = json("connectors/capabilities/claude-robotics.json");
    for (const tool of ["list_connected_devices", "get_device_capabilities", "observe_device_state"]) {
      expect(contract.device_tools).toContain(tool);
      expect(sensor).toContain(tool);
    }
  });
  it("retains the existing Cursor plugin and resolves every new marketplace source", () => {
    const entries = json(".cursor-plugin/marketplace.json").plugins;
    expect(entries.some((entry: {name: string}) => entry.name === "rqm-jobs")).toBe(true);
    expect(entries.some((entry: {name: string}) => entry.name === "robotics-lab")).toBe(true);
    expect(new Set(entries.map((entry: {name: string}) => entry.name)).size).toBe(entries.length);
    for (const name of brands) {
      const entry = entries.find((entry: {name: string}) => entry.name === name);
      expect(entry.source).toBe(cursorRoot(name));
      expect(existsSync(resolve(root, entry.source, ".cursor-plugin/plugin.json"))).toBe(true);
    }
  });
  it.each(brands)("%s packages both hosts with valid local assets and a credential-free discovery connection", (name) => {
    const base = `connectors/plugins/${name}`;
    const cursorBase = cursorRoot(name);
    const cursor = json(`${cursorBase}/.cursor-plugin/plugin.json`);
    const claude = json(`${base}/.claude-plugin/plugin.json`);
    expect(cursor.name).toBe(name); expect(claude.name).toBe(name);
    expect(cursor.license).toBe("Apache-2.0"); expect(claude.license).toBe("Apache-2.0");
    for (const manifest of [cursor, claude]) {
      for (const component of [manifest.mcpServers ?? "./.mcp.json", manifest.skills, ...(manifest.logo ? [manifest.logo] : []), ...(manifest.icon ? [manifest.icon] : [])]) {
        const base = manifest === cursor ? cursorBase : `connectors/plugins/${name}`;
        const target = resolve(root, base, component);
        expect(relative(resolve(root, base), target).startsWith("..")).toBe(false);
        expect(existsSync(target)).toBe(true);
      }
    }
    const config = json(`${cursorBase}/mcp.json`);
    const product = name === "waveengine" ? "wave" : name === "robotics-lab" ? "robotics" : "quantum";
    const endpoint = `https://jobs.rqmtechnologies.com/mcp/plugins/${product}`;
    expect(Object.keys(config.mcpServers)).toEqual([name]);
    expect(config.mcpServers[name].url).toBe(product === "quantum" ? `${endpoint}/cursor` : endpoint);
    expect(config.mcpServers[name].auth.CLIENT_ID).toBe(`rqm-cursor-${product}`);
    expect(config.mcpServers[name].auth.CLIENT_SECRET).toBeUndefined();
    const claudeEndpoint = name === "robotics-lab" ? endpoint + "-lab" : endpoint;
    expect(json(`${base}/.mcp.json`).mcpServers).toEqual({[name]:{type:"http",url:claudeEndpoint}});
    expect(read(`${base}/LICENSE`)).toContain("Apache License");
    expect(read(`${base}/NOTICE`)).toContain("this plugin folder only");
    const listing = json(`${cursorBase}/listing.json`);
    const skill = read(`${base}/skills/${name}/SKILL.md`);
    if (name === "robotics-lab") {
      const guidance = (id: string) => read(`${base}/skills/${id}/SKILL.md`);
      expect(read(`${base}/README.md`)).toContain(claudeEndpoint);
      expect(skill).not.toMatch(/list_buyer_jobs|search_buyer_jobs|run_account_job/);
      expect(skill).toContain("explore_robotics_experiments");
      expect(guidance("panda-cloud-planning")).toContain("Never switch keys");
      expect(guidance("analyze-robot-motion")).toContain("example: true");
      expect(guidance("calibrate-robot-sensors")).toContain("check_frame_chain");
      expect(guidance("connect-robot-sensors")).toContain("Ordinary sensor pairings accept no commands");
      expect(guidance("analyze-sensor-sessions")).toContain("Never substitute a simulation");
      expect(guidance("camera-tasks")).toContain("Never offer physical dispatch on that service");
    } else {
      expect(skill).toContain(`product: ${listing.product}`);
    }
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
  it("pins the hosted B5 reference outside the Claude package while preserving the legacy Cursor and ChatGPT images", () => {
    const filename = "robotics-d94a234335751083.png";
    const local = `assets/${filename}`;
    const remote = `https://jobs.rqmtechnologies.com/assets/branding/${filename}`;
    const plugin = cursorRoot("robotics-lab");
    const chatgpt = "connectors/chatgpt/robotics-lab";
    expect(json(`${plugin}/.cursor-plugin/plugin.json`).logo).toBe(`./${local}`);
    const claude = 'connectors/plugins/robotics-lab';
    const manifest = json(`${claude}/.claude-plugin/plugin.json`);
    expect(manifest.version).toBe('1.5.4');
    expect(manifest.description).toContain("paid cloud jobs");
    expect(manifest.description).toContain("commissioned camera");
    const overview = read(claude + "/README.md");
    expect(overview).toContain("reserve and spend prepaid RQM credits");
    expect(overview).toContain("local operator confirmation");
    expect(manifest.mcpServers).toBeUndefined();
    expect(manifest.icon).toBeUndefined();
    expect(readdirSync(resolve(root, claude), {recursive: true})).not.toEqual(
      expect.arrayContaining([expect.stringMatching(/\.(png|jpe?g|gif|svg|webp|woff2?|ttf|otf)$/i)])
    );
    const b5 = readFileSync(resolve(root,"tests/fixtures/branding/robotics-b5.png"));
    expect(createHash("sha256").update(b5).digest("hex")).toBe("24c630bed144eb6750d6ba0a3c93b628bf4d4d65180f864e84b844bbcecddb83");
    expect(manifest.privacyPolicyUrl).toContain("/blob/codex/claude-robotics-lab/");
    expect(manifest.homepage).toBe("https://www.rqmtechnologies.com/robotics-lab");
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
    const base = 'connectors/plugins/resonant-quantum-mechanics';
    for (const file of ['.cursor-plugin/plugin.json', 'listing.json'])
      expect(json(`${base}/${file}`).version).toBe('0.3.3');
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

 describe('Claude package guidance', () => {
  it('keeps Claude and Cursor routing and versions separate', () => {
    const base = 'connectors/plugins/resonant-quantum-mechanics';
    const claude = json(`${base}/.claude-plugin/plugin.json`);
    expect(claude.version).toBe('0.3.2');
    expect(claude.mcpServers).toBe('./.mcp.json');
    expect(claude.skills).toBe('./skills/');
    expect(json(`${base}/.cursor-plugin/plugin.json`).version).toBe('0.3.3');
    expect(json(`${base}/.cursor-plugin/plugin.json`).skills).toBe('./cursor-skills/');
    const skill = read(`${base}/skills/resonant-quantum-mechanics/SKILL.md`);
    for (const boundary of ['34 base tools', '23 conditional', 'positive available balance',
      'explicit approval', 'Emerald renewal was failing', 'original idempotency',
      'settle the original approved charge exactly once']) expect(skill).toContain(boundary);
    expect(skill).not.toContain('/account/credits');
    expect(skill).not.toContain('Current CLI discovery reports 52');
  });
});
