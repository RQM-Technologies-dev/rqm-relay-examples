// Anonymous contract check. Only lists tools and reads the public service catalog.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const base = new URL("../connectors/plugins/resonant-quantum-mechanics/", import.meta.url);
const config = JSON.parse(readFileSync(new URL(".mcp.json", base), "utf8"));
const endpoint = config.mcpServers["resonant-quantum-mechanics"].url;
assert.equal(endpoint, "https://jobs.rqmtechnologies.com/mcp/plugins/quantum");
const client = new Client({ name: "rqm-claude-catalog-check", version: JSON.parse(readFileSync(new URL(".claude-plugin/plugin.json", base), "utf8")).version });
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint)));
  const { tools, nextCursor } = await client.listTools();
  assert.equal(nextCursor, undefined, "Review further catalog pages before release");
  const readme = readFileSync(new URL("README.md", base), "utf8");
  const [standard, owner] = readme.split("## Additional owner tools");
  const rows = text => [...text.matchAll(/^\| ([a-z][a-z0-9_]+) \|/gm)].map(m => m[1]);
  assert.deepEqual(rows(standard).sort(), tools.map(t => t.name).sort(), "Public tool documentation drift");
  assert.deepEqual(rows(owner).sort(), ["describe", "get", "prepare", "revoke"].map(verb => verb + "_hardware_readiness"));
  const writes = tools.filter(t => t.annotations?.readOnlyHint !== true).map(t => t.name);
  const documentedWrites = [
    "quote_hardware_execution", "review_quantum_experiment_price", "submit_hardware_execution",
    "submit_quantum_experiment", "cancel_hardware_execution", "get_hardware_execution",
    "get_hardware_receipt", "refresh_hardware_execution", "get_quantum_experiment",
    "recover_quantum_experiment", "plan_hardware_variational_workflow", "bind_hardware_variational_iteration",
    "recover_hardware_variational_workflow", "stop_hardware_variational_workflow", "quote_variational_budget",
    "approve_variational_budget", "submit_variational_child", "get_variational_budget",
  ];
  const paid = rows(standard.split("## Paid software jobs")[1].split("## Hardware planning")[0]);
  assert.deepEqual(writes.sort(), [...paid, ...documentedWrites].sort(), "Review changes to account and spending effects");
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
  assert.deepEqual(paid.sort(), ["optimize_quantum_circuit", ...mappings.map(m => m.tool_name)].sort());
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
