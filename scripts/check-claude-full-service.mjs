// Anonymous contract check. Only lists tools and reads the public service catalog.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const base = new URL("../connectors/plugins/resonant-quantum-mechanics/", import.meta.url);
const config = JSON.parse(readFileSync(new URL(".mcp.json", base), "utf8"));
const endpoint = config.mcpServers["resonant-quantum-mechanics"].url;
assert.equal(endpoint, "https://jobs.rqmtechnologies.com/mcp/plugins/quantum");
const client = new Client({ name: "rqm-claude-catalog-check", version: "0.3.14" });
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint)));
  const { tools } = await client.listTools();
  const byName = new Map(tools.map(t => [t.name, t]));
  for (const name of ["get_account_job", "list_account_jobs", "list_quantum_hardware",
    "plan_quantum_experiment", "review_quantum_experiment_price", "submit_quantum_experiment",
    "learn_quantum_circuit", "learn_quantum_gate_order", "explain_quantum_circuit", "search_buyer_jobs"])
    assert(byName.has(name), name);
  assert.equal(byName.get("list_buyer_jobs")?.annotations?.readOnlyHint, true);
  const response = await client.callTool({name: "list_buyer_jobs", arguments: {product:"quantum"}});
  assert(!response.isError);
  const { operation_tools: mappings, descriptors, product } = response.structuredContent;
  assert.equal(product, "quantum");
  assert(mappings.length > 0);
  assert.equal(new Set(mappings.map(m => m.service_id)).size, mappings.length);
  assert.deepEqual(mappings.map(m => m.service_id).sort(), descriptors.map(d => d.service_id).sort());
  for (const { tool_name } of mappings) {
    const tool = byName.get(tool_name);
    assert(tool, tool_name);
    for (const key of ["request", "max_total_price", "idempotency_key"])
      assert(tool.inputSchema.required.includes(key), tool_name + " requires " + key);
  }
  console.log(tools.length, "tools and", mappings.length, "named software contracts verified without execution.");
} finally {
  await client.close();
}
