// Manual, anonymous check of the free lesson through the Claude package endpoint.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { AjvJsonSchemaValidator } from "@modelcontextprotocol/sdk/validation/ajv";

const config = JSON.parse(readFileSync(new URL("../connectors/claude/quantum-computing/.mcp.json", import.meta.url)));
const endpoint = config.mcpServers["resonant-quantum-mechanics"].url;
assert.equal(endpoint, "https://jobs.rqmtechnologies.com/mcp/plugins/quantum");
// The server describes quaternion tuples using JSON Schema 2020-12 prefixItems.
const validator = addFormats(new Ajv2020({ strict: false }));
const client = new Client({ name: "claude-package-lesson-check", version: JSON.parse(readFileSync(new URL("../connectors/claude/quantum-computing/.claude-plugin/plugin.json", import.meta.url))).version },
  { jsonSchemaValidator: new AjvJsonSchemaValidator(validator) });
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint), { requestInit: { headers: { "User-Agent": "Claude/RQM-contract-check" } } }));
  const name = "learn_quantum_gate_order";
  const descriptor = (await client.listTools()).tools.find(tool => tool.name === name);
  assert(descriptor?.annotations?.readOnlyHint);
  const call = async args => {
    const result = await client.callTool({ name, arguments: args });
    assert(!result.isError);
    const lesson = JSON.parse(result.content.find(block => block.type === "text" && block.text.startsWith("{")).text);
    assert.equal(lesson.shots, 0);
    assert.equal(lesson.billing, "free_no_account");
    return lesson;
  };
  const prompt = await call({});
  assert.equal(prompt.stage, "predict");
  assert.equal(prompt.results, undefined);
  const predictions = ["rx_then_rz", "rz_then_rx"].map(circuit_id => ({ circuit_id, probabilities: { "+": 0.5, "-": 0.5 } }));
  const comparison = await call({ predictions });
  assert.equal(comparison.stage, "compare");
  assert.equal(comparison.results.length, 2);
  for (const [i, row] of comparison.results.entries()) {
    assert.equal(row.id, predictions[i].circuit_id);
    assert.deepEqual(row.predicted_x, predictions[i].probabilities);
    const expectedX = i === 0 ? [1, 0] : [0.5, 0.5];
    for (const [actual, expected] of [[row.x["+"], expectedX[0]], [row.x["-"], expectedX[1]], [row.z["0"], 0.5], [row.z["1"], 0.5]]) {
      assert(Math.abs(actual - expected) < 1e-10);
    }
  }
  const uri = descriptor._meta?.ui?.resourceUri;
  assert.equal(typeof uri, "string");
  const resource = await client.readResource({ uri });
  assert.equal(resource.contents[0]?.mimeType, "text/html;profile=mcp-app");
  console.log("Passed both lesson stages, both X/Z comparisons and MCP App resource read. Claude rendering requires host observation.");
} finally {
  await client.close();
}
