import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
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
      expect(entry.source).toBe(`connectors/plugins/${name}`);
      expect(existsSync(resolve(root, entry.source, ".cursor-plugin/plugin.json"))).toBe(true);
    }
  });
  it.each(brands)("%s packages both hosts with valid local assets and a credential-free discovery connection", (name) => {
    const base = `connectors/plugins/${name}`;
    const cursor = json(`${base}/.cursor-plugin/plugin.json`);
    const claude = json(`${base}/.claude-plugin/plugin.json`);
    expect(cursor.name).toBe(name); expect(claude.name).toBe(name);
    expect(cursor.license).toBe("Apache-2.0"); expect(claude.license).toBe("Apache-2.0");
    for (const manifest of [cursor, claude]) {
      for (const component of [manifest.mcpServers, manifest.skills, ...(manifest.logo ? [manifest.logo] : []), ...(manifest.icon ? [manifest.icon] : [])]) {
        const target = resolve(root, base, component);
        expect(relative(resolve(root, base), target).startsWith("..")).toBe(false);
        expect(existsSync(target)).toBe(true);
      }
    }
    const config = json(`${base}/mcp.json`);
    const product = name === "waveengine" ? "wave" : name === "robotics-lab" ? "robotics" : "quantum";
    const endpoint = `https://jobs.rqmtechnologies.com/mcp/plugins/${product}`;
    expect(Object.keys(config.mcpServers)).toEqual([name]);
    expect(config.mcpServers[name].url).toBe(product === "quantum" ? `${endpoint}/cursor` : endpoint);
    expect(config.mcpServers[name].auth.CLIENT_ID).toBe(`rqm-cursor-${product}`);
    expect(config.mcpServers[name].auth.CLIENT_SECRET).toBeUndefined();
    expect(json(`${base}/.mcp.json`).mcpServers[name]).toEqual({type:"http",url:endpoint});
    expect(read(`${base}/LICENSE`)).toContain("Apache License");
    expect(read(`${base}/NOTICE`)).toContain("this plugin folder only");
    const listing = json(`${base}/listing.json`);
    const skill = read(`${base}/skills/${name}/SKILL.md`);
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
  it("keeps the three host references on identical approved PNG bytes", () => {
    const filename = "robotics-d94a234335751083.png";
    const local = `assets/${filename}`;
    const remote = `https://jobs.rqmtechnologies.com/assets/branding/${filename}`;
    const plugin = "connectors/plugins/robotics-lab";
    const chatgpt = "connectors/chatgpt/robotics-lab";
    expect(json(`${plugin}/.cursor-plugin/plugin.json`).logo).toBe(`./${local}`);
    expect(json(`${plugin}/.claude-plugin/plugin.json`).icon).toBe(`./${local}`);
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
  it('preserves the live Claude full-service connection and requires explicit spending approval', () => {
    const base = 'connectors/plugins/resonant-quantum-mechanics';
    const manifest = json(base + '/.claude-plugin/plugin.json');
    expect(manifest.version).toBe('0.3.20');
    expect(manifest.name).toBe('resonant-quantum-mechanics');
    expect(manifest.displayName).toBe('Resonant Quantum Mechanics');
    expect(manifest.author).toEqual({ name: 'RQM Technologies LLC' });
    expect(manifest.mcpServers).toBe('./.mcp.json');
    expect(json(base + '/.mcp.json')).toEqual({ mcpServers: {
      [manifest.name]: {type: 'http', url: 'https://jobs.rqmtechnologies.com/mcp/plugins/quantum'}
    }});
    const skill = read(base + '/skills/resonant-quantum-mechanics/SKILL.md');
    for (const term of ['learn_quantum_circuit','learn_quantum_gate_order','explain_quantum_circuit',
      'operation_tools','max_total_price','idempotency_key','explicit approval','explicit user approval of the exact fresh quote'])
      expect(skill).toContain(term);
    expect(skill).not.toContain('run_account_job');
  });
});

it('packages the 19 lesson circuits without changing the reviewed inputs', () => {
  const text = read('connectors/plugins/resonant-quantum-mechanics/skills/resonant-quantum-mechanics/references/lesson-circuits.md');
  // Reconstruct each reviewed circuit from the readable table and keep the original digest.
  const catalog = text.split('\n').filter(line => line.startsWith('| ')).slice(2).map(line => {
    const [, lesson, id, basis, gates] = line.split('|').map(cell => cell.trim());
    const qubits = id === 'bell' ? 2 : 1;
    const operations = gates === 'None' ? [] : gates!.split(', ').map(token => {
      const [gate, angle] = token.split(' ');
      return {gate, targets: [gate === 'cx' ? 1 : 0], controls: gate === 'cx' ? [0] : [],
        params: angle === undefined ? {} : {angle: Number(angle)}};
    });
    const measurements = [{qubits: qubits === 2 ? [0, 1] : [0], basis: 'Z', register: null}];
    const circuit_ir = {schema_version: '0.2', qubits, operations, measurements, metadata: {}};
    return JSON.stringify({lesson, id, circuit_ir, basis});
  }).join('\n') + '\n';
  expect(createHash('sha256').update(catalog).digest('hex')).toBe('ec6eaf5edf811a34a82a383ba623080e7f79ffe64a23ce69f72c8493d17654ef');
  const rows = catalog.trim().split('\n').map(line => JSON.parse(line));
  expect(rows).toHaveLength(19);
  expect(rows.filter(row => row.circuit_ir.operations.length === 0)).toMatchObject([{lesson: 'qubits', id: 'initial'}]);
});

describe("Claude directory disclosures", () => {
  const base = "connectors/plugins/resonant-quantum-mechanics";
  const manifest = json(base + "/.claude-plugin/plugin.json");
  const readme = read(base + "/README.md");
  const skill = read(base + "/skills/resonant-quantum-mechanics/SKILL.md");
  const privacy = read(base + "/PRIVACY.md");

  it("keeps the live MCP declaration and explains account changes up front", () => {
    expect(createHash("sha256").update(read(base + "/.mcp.json")).digest("hex"))
      .toBe("8262d85f0ed53770e981e9fb5aba44d25749a0bb6c9c355949c31b65153ca800");
    for (const text of [manifest.description, skill.split("---")[1], readme.split("##")[0]]) {
      for (const term of ["paid", "spend", "budget", "cancellation", "settle", "workflow", "template"])
        expect(text.toLowerCase()).toContain(term);
    }
    expect(manifest.privacyPolicyUrl).toBe(
      manifest.repository + "/blob/codex/claude-033-lesson-presets/docs/claude-quantum-privacy.md"
    );
    const linked = read("docs/claude-quantum-privacy.md");
    expect(linked).toContain("mailto:");
    expect(linked.slice(linked.indexOf("## Information"))).toBe(privacy.slice(privacy.indexOf("## Information")));
  });

  it("covers delivery on submission, follow-up, cancellation and multi-job budget checks", () => {
    const rows = new Map([...readme.matchAll(/^\| (\w+) \| ([^|]+) \|$/gm)].map(m => [m[1], m[2]]));
    for (const name of ["submit_quantum_experiment", "submit_hardware_execution", "submit_variational_child",
      "get_variational_budget", "cancel_hardware_execution", "review_quantum_experiment_price"])
      expect(rows.get(name), name).toContain("settle");
    for (const name of ["get_hardware_execution", "get_hardware_receipt", "refresh_hardware_execution",
      "get_quantum_experiment", "recover_quantum_experiment"]) {
      expect(readme.split("## Hardware status, receipts and recovery")[1].split("##")[0]).toContain("| " + name + " |");
      expect(skill.split("Before using ")[1].split("obtain consent")[0]).toContain(name);
    }
    for (const text of [readme, privacy, skill]) {
      expect(text).toContain("12 automatic");
      expect(text).toContain("multiple");
    }
    for (const verb of ["describe", "get", "prepare", "revoke"])
      expect(skill).toContain(verb + "_hardware_readiness");
    expect(skill).toContain("never submit the job again in chat");
  });
});
