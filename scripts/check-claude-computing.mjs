// Anonymous contract check. Only lists tools and reads the public service catalog.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const base = new URL("../connectors/claude/quantum-computing/", import.meta.url);
const config = JSON.parse(readFileSync(new URL(".mcp.json", base), "utf8"));
const endpoint = config.mcpServers["resonant-quantum-mechanics"].url;
assert.equal(endpoint, "https://jobs.rqmtechnologies.com/mcp/plugins/quantum");
const client = new Client({ name: "rqm-claude-catalog-check", version: "1.1.1" });
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint), { requestInit: { headers: { "User-Agent": "Claude/RQM-contract-check" } } }));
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
  const quoteFields = ["selected_device_arn", "plan_request", "plan_sha256", "target_snapshot_id", "idempotency_key"];
  const approvalFields = ["quote_id", "idempotency_key", "approved_quote_sha256", "approved_maximum_charge", "approved_currency"];
  for (const [name, keys] of [["review_quantum_experiment_price",quoteFields],["submit_quantum_experiment",approvalFields]]) {
    assert.deepEqual([...byName.get(name).inputSchema.required].sort(), keys.sort());
  }
  assert.equal(byName.get("get_settled_hardware_result").annotations.readOnlyHint, true);
  const resources = (await client.listResources()).resources;
  assert.equal(resources.length,3);
  assert.doesNotMatch(JSON.stringify(tools), /approve_spending|show_run_button|quantum-quote-card/);
  const advertised = new Set(tools.map(t => t._meta?.ui?.resourceUri).filter(Boolean));
  for (const uri of advertised) assert(resources.some(r => r.uri === uri));
  let total = 0;
  for (const { uri } of resources) {
    const { contents: [page] } = await client.readResource({uri});
    assert.equal(page.mimeType, "text/html;profile=mcp-app");
    assert.equal(page.uri, uri);
    assert(page.text.length > 0);
    assert.doesNotMatch(page.text, /Approve and run|submit_quantum_experiment|paymentRequest|cardNumber/i);
    total += Buffer.byteLength(page.text);
  }
  assert(total < 2_000_000);
  console.log(resources.length, "resources loaded,", total, "bytes");
  console.log(tools.length, "tools and", mappings.length, "named software contracts verified without execution.");
} finally {
  await client.close();
}
