import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
const root = resolve(import.meta.dirname, "..");
const json = (path: string) => JSON.parse(readFileSync(resolve(root, path), "utf8"));
const brands = { quantum: "resonant-quantum-mechanics", wave: "waveengine", robotics: "robotics-lab" } as const;
const fixtures = json("tests/fixtures/chatgpt-discovery.json");
// Restore the verified published Quantum 0.6.1 privacy baseline, including
// free teaching and hardware recovery; other legal/auth/artwork pins stay exact.
const quantumChatGPTUpdates: Record<string, string> = {
  "connectors/chatgpt/resonant-quantum-mechanics/PRIVACY.md": "f7b9967df96579e5d143c90a8d3d366eadcb99eed2af55962a673d880c4ed32a",
};
// Reviewed Wave instruction-only correction for Jobs PR191's named surface.
// Keep the historical baseline and all other products, auth and assets exact.
const waveInstructionUpdates: Record<string, string> = {
  "connectors/chatgpt/waveengine/PRIVACY.md": "81aa11cf46d64dabaf36692f1f3bbf70f52ae04d753336267605f2fe76019a34",
  "connectors/cursor-plugins/waveengine/PRIVACY.md": "75471cceb3e9fc39c0513662121b2b44df8cf8ad244896872945e175839a882b",
  "connectors/cursor-plugins/waveengine/README.md": "7296ae8e4b3e943a868f5c765bba5689fe9d999ce581bb018ac8a56954f70be4",
  "connectors/cursor-plugins/waveengine/REVIEWER.md": "b868f3baa988523c03107c2321cfa24542c4eda8c5eff44c3a6718ba8ce49a29",
  "connectors/cursor-plugins/waveengine/skills/waveengine/SKILL.md": "be1dbfaab9f5c6486abad86e170584a4ea7870d41ec2de3a40cd4ba7d23c4d68",
};
// Cursor 0.3.3 discovery guidance; Claude configuration, manifests and assets stay pinned.
const quantumInstructionUpdates: Record<string, string> = {
  "connectors/cursor-plugins/resonant-quantum-mechanics/.cursor-plugin/plugin.json": "c1e968dac8ffcdad53cc1ec7655f0af0f11b41a59949b144b1c689040fdbe111",
  "connectors/cursor-plugins/resonant-quantum-mechanics/listing.json": "2179db71efa820c4bcb2bcf3ca30a942180bd1d6dd5ec8c9710587423e82bb20",
  "connectors/cursor-plugins/resonant-quantum-mechanics/PRIVACY.md": "96f89d938cdc2f6ce7345972422d7ccf8ce4283a89304bb5f78c5ba46694225a",
  "connectors/cursor-plugins/resonant-quantum-mechanics/README.md": "b244d81f9da39d1fbd43f5685ee02a0af1d72e869ebba39fc422719827c323c3",
  "connectors/cursor-plugins/resonant-quantum-mechanics/REVIEWER.md": "66467fd05744fa4e92435f293c35f4995f19b10b3ded98de89f3d5ec5df20fbc",
  "connectors/cursor-plugins/resonant-quantum-mechanics/OPERATIONS.md": "fbd96310f47455baabc6c39901f8292d6674202dda5e598967c37a3bf7d28bce",
  "connectors/cursor-plugins/resonant-quantum-mechanics/mcp.json": "bdedfe1e851bf1d7c92644ea618562fcaf810500f9124cc97df362ba3bfe587a"
};
const retirementUpdates: Record<string, string> = {
  "connectors/cursor-plugins/waveengine/README.md": "1851850fe292c8f2c81ee2f288e5b87751fe8ba0a667d5cbfee1ea057723ea5b",
  "connectors/cursor-plugins/robotics-lab/README.md": "220466aa37dc2c9f9fddb978c21a251c7a9793999210c99e44af9ac1c5c52986",
  "connectors/cursor-plugins/resonant-quantum-mechanics/README.md": "f099c742b350a38bd40e4777bdc44104718c5040dd3c94a80c06d7a7131248ac",
  "connectors/plugins/READINESS.md": "b4d5763d3b9b6a7b241ff78bc8485d07c1be81854ed3748f27b97721d3c50bb6",
  "connectors/plugins/README.md": "bac18b99b9183f3a7a84a45d5e53463b9e0c19052991ba71565235fe30695f40",
  "connectors/plugins/SUBMISSION.md": "a6b627b24e483f3cb84f265b94f0234039ab19406938a08c4c4044fb9464cb41",
  "connectors/claude-setup.md": "d47fc627ee7baeec88c35658e56cd52838af44af79d726bbf07355df3e56ddf2",
  ".cursor-plugin/marketplace.json": "0c4f45cc144b8f36b69797eb082e9cf235370f0ff66f46be194ffb05e39616c6",
  "connectors/cursor-plugins/waveengine/listing.json": "8e59621a8323ac3ae6989a9bcb94bae2a46ab133179fda644ad88f228bb24658",
  "connectors/cursor-plugins/robotics-lab/listing.json": "aff720a2ed00e311896967dac490848552b50f6b9a98f857d65101586b5fbbb3",
  "connectors/cursor-plugins/resonant-quantum-mechanics/listing.json": "80a28c29a74472d4364bd9577f2204bbbd595470139e3e1f125870250d8c73af"
};
describe("ChatGPT discovery contract proposals", () => {
  it("maps nine coordinated flagship contracts without presenting host evaluation results", () => {
    expect(fixtures.status).toBe("proposed_host_evaluations_not_run");
    expect(fixtures.observed_host_results).toEqual([]);
    expect(fixtures.flagships).toHaveLength(9);
    const ids = new Set(fixtures.cases.map((entry: {id: string}) => entry.id));
    expect(ids.size).toBe(fixtures.cases.length);
    for (const product of Object.keys(brands)) {
      expect(fixtures.flagships.filter((entry: {product: string}) => entry.product === product)).toHaveLength(3);
    }
    for (const flagship of fixtures.flagships) {
      expect(flagship.accepted_formats.length).toBeGreaterThan(0);
      expect(flagship.claim_boundary.length).toBeGreaterThan(0);
      for (const id of flagship.jobs_fixture_ids) expect(ids.has(id)).toBe(true);
      const cases = fixtures.cases.filter((entry: {id: string}) => flagship.jobs_fixture_ids.includes(entry.id));
      expect(cases.some((entry: {kind: string}) => entry.kind === "positive")).toBe(true);
      expect(cases.some((entry: {kind: string}) => entry.kind === "negative")).toBe(true);
      expect(cases.some((entry: {kind: string}) => entry.kind === "missing_input")).toBe(true);
    }
    for (const entry of fixtures.cases) {
      expect(entry.query).not.toMatch(/RQM|WaveEngine|Robotics Lab/i);
      if (entry.kind === "negative" || entry.kind === "irrelevant") {
        expect(entry.expected_service_id).toBeNull();
        expect(entry.expected_action).toBe("abstain_from_execution");
      } else {
        expect(fixtures.flagships.some((flagship: {service_id: string; product: string}) => flagship.service_id === entry.expected_service_id && flagship.product === entry.expected_product)).toBe(true);
      }
    }
  });
  it("maps starter prompts to reviewed free/hardware tools or source-supported buyer service IDs", () => {
    for (const brand of Object.values(brands)) {
      const manifest = json(`connectors/chatgpt/${brand}/plugin.json`);
      const prompts = manifest.extensions["com.openai"].interface.defaultPrompt;
      expect(prompts).toEqual(fixtures.default_prompts[brand]);
      if (brand === "resonant-quantum-mechanics") {
        expect(prompts).toHaveLength(2);
        const toolRoutes = fixtures.default_prompt_tools[brand];
        expect(toolRoutes).toHaveLength(prompts.length);
        const reviewed = manifest.extensions["com.openai"].review.test_cases.positive;
        for (const tools of toolRoutes) {
          expect(reviewed.some((entry: {tools_triggered: string}) => entry.tools_triggered === tools.join(", "))).toBe(true);
        }
        continue;
      }
      expect(prompts).toHaveLength(3);
      expect(fixtures.default_prompt_service_ids[brand]).toHaveLength(prompts.length);
      for (const ids of fixtures.default_prompt_service_ids[brand]) {
        expect(ids.length).toBeGreaterThan(0);
        for (const id of ids) expect(fixtures.starter_contracts.some((contract: {service_id: string}) => contract.service_id === id)).toBe(true);
      }
    }
  });
});
describe("Claude and Cursor non-regression", () => {
  it("preserves ChatGPT identities, OAuth configuration, artwork and legal notices", () => {
    const baseline = json("tests/fixtures/chatgpt-protected-hosts.json");
    for (const [path, digest] of Object.entries(baseline.chatgpt_files)) {
      expect(createHash("sha256").update(readFileSync(resolve(root,path))).digest("hex"),path).toBe(quantumChatGPTUpdates[path] ?? waveInstructionUpdates[path] ?? digest);
    }
    for (const brand of Object.values(brands)) {
      const manifest = json(`connectors/chatgpt/${brand}/plugin.json`);
      delete manifest.version; delete manifest.description;
      const openai = manifest.extensions["com.openai"];
      delete openai.review; delete openai.publication; delete openai.onboardingSkill;
      for (const field of ["shortDescription", "longDescription", "defaultPrompt"]) delete openai.interface[field];
      expect(manifest).toEqual(baseline.chatgpt_metadata[brand]);
    }
  });
  it("preserves protected host files with pinned security and Wave instruction updates", () => {
    const baseline = json("tests/fixtures/chatgpt-protected-hosts.json");
    // Pin the delisted Claude archive without relaxing the host inventory.
    baseline.files["connectors/plugins/robotics-lab/.claude-plugin/plugin.json"] = "3e239161dd08dd6c37e0afe1651350fcb230bc4dbcc769e18d11ef07caea6882";
    baseline.files["connectors/plugins/robotics-lab/.mcp.json"] = "29049330ff3a811659ea5ed32aceb56dd436bffb9e40bfc1d46a496266df9bba";
    baseline.files["connectors/plugins/robotics-lab/LICENSE"] = "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30";
    baseline.files["connectors/plugins/robotics-lab/NOTICE"] = "9d5f7ae4f68d7f26ee9f3dc572ff2207e3d53d4c764d246a6f98bad8bf9cc69d";
    baseline.files["connectors/plugins/robotics-lab/PRIVACY.md"] = "ac4974c1e915116a74bb22ffec1bea3a84cc807b8be086c8540fd12f1833d302";
    baseline.files["connectors/plugins/robotics-lab/README.md"] = "e61123517d68a0a8080fcc2c6cf8d2ac0b0033b39ee45211bbf61a71bbc2a065";
    // Migrate the shared logo pin while retaining the original baseline fixture.
    delete baseline.files["connectors/cursor-plugins/resonant-quantum-mechanics/assets/icon.svg"];
    baseline.files["connectors/cursor-plugins/resonant-quantum-mechanics/assets/icon.png"] = "d6cf88b3081ebb2a948b501c6fbd0e8ddee26690b983f3896d3b686f7a2f1a13";
    // Release security fixes SDK/client transport and parser advisories in the
    // independent desktop lock. Keep PR22's baseline intact and pin only the
    // two reviewed dependency-file hashes; all manifests/auth/source stay exact.
    const securityUpdates: Record<string, string> = {
      "connectors/claude-desktop/package.json": "9920058c315e1eb8faf383ee64e633c3e70ac1a643dd32464be6413aa651867f",
      "connectors/claude-desktop/package-lock.json": "27e8a999ae74e8da5aeae259e0a3cbe8d2a50c9d332593fa74eaa737d76a4f0a",
    };
    expect(Object.keys(securityUpdates).sort()).toEqual([
      "connectors/claude-desktop/package-lock.json",
      "connectors/claude-desktop/package.json",
    ]);
    for (const [path, digest] of Object.entries(baseline.files)) {
      expect(createHash("sha256").update(readFileSync(resolve(root,path))).digest("hex"),path).toBe(retirementUpdates[path] ?? securityUpdates[path] ?? quantumInstructionUpdates[path] ?? waveInstructionUpdates[path] ?? digest);
    }
    // Catch added host files as well as modified or deleted files.
    const directories = ["connectors/cursor-plugins", "connectors/plugins", "connectors/claude-desktop", "connectors/cursor", ".cursor-plugin"];
    const walk = (directory: string): string[] => readdirSync(resolve(root,directory), {withFileTypes:true}).flatMap(entry => entry.isDirectory() ? walk(`${directory}/${entry.name}`) : [`${directory}/${entry.name}`]);
    for (const directory of directories) {
      const actual = walk(directory).filter(path => !path.includes("/dist/") && !path.includes("/node_modules/"));
      expect(actual.sort()).toEqual([...Object.keys(baseline.files), "connectors/cursor-plugins/resonant-quantum-mechanics/OPERATIONS.md", "connectors/cursor-plugins/resonant-quantum-mechanics/cursor-skills/resonant-quantum-mechanics/SKILL.md"].filter(path => path.startsWith(directory+"/")).sort());
    }
  });
});
