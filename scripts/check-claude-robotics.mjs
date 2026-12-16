// Explicit, unauthenticated release probe. The allowlist is independent of server metadata.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const contract = json("../connectors/capabilities/claude-robotics.json");
const pkg = "../connectors/plugins/robotics-lab/";
const manifest = json(pkg + ".claude-plugin/plugin.json");
const config = json(pkg + ".mcp.json");
const endpoint = "https://jobs.rqmtechnologies.com/mcp/plugins/robotics-lab";
assert.equal(contract.endpoint, endpoint);
assert.deepEqual(config, {mcpServers: {"robotics-lab": {type:"http", url:endpoint}}});
const client = new Client({name:"rqm-robotics-plugin-check",version:manifest.version});
const options = {requestInit: {redirect:"error",credentials:"omit"}};
const link = (parent, child, position_m) => ({parent, child, transform:{position_m, quaternion_wxyz:[1,0,0,0]}});
const cases = [
  ["get_robotics_lab_capability", {}, "free_analyses"],
  ["analyze_robot_trajectory", {example:true}, "4.2426"],
  ["analyze_orientation_coverage", {example:true}, "0.3333"],
  ["check_frame_chain", {data:{chain:[link("base","tool",[0.1,0,0]),link("tool","camera",[0,0.2,0])]}}, "[0.1, 0.2, 0]"],
  ["evaluate_hand_eye_calibration", {example:true}, "3.5355"],
  ["explore_panda_workcell", {scenario:"obstacle"}, "58.94"],
  ["inspect_panda_trajectory", {scenario:"constrained",seconds:3}, "rejected"],
  ["validate_motion_request", {request:{}}, '"valid":false'],
];
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint),options));
  const {tools} = await client.listTools();
  const free = cases.map(([name])=>name);
  assert.deepEqual([...free].sort(),[contract.discovery_tool,...contract.analysis_tools,...contract.demo_and_validation_tools].sort());
  assert.deepEqual(tools.map(t=>t.name).sort(),[...free,...contract.account_tools].sort());
  const uris = new Set();
  for (const [name, args, expected] of cases) {
    const tool = tools.find(t=>t.name===name);
    assert.equal(tool.annotations.readOnlyHint,true);
    assert.deepEqual(tool._meta.securitySchemes,[{type:"noauth"}]);
    const result = await client.callTool({name,arguments:args});
    assert(!result.isError,name);
    assert(JSON.stringify(result.structuredContent).includes(expected),name);
    assert(result.content.some(c=>c.type==="text"&&c.text.length>0),name);
    if(contract.analysis_tools.includes(name)||name==="explore_panda_workcell"){
      const uri = tool._meta.ui.resourceUri;
      assert.match(uri,/^ui:\/\/rqm\/robotics-(analysis|lab)\/0\.3\.0-[a-f0-9]{16}\.html$/);
      uris.add(uri);
    }
    console.log("PASS",name);
  }
  assert.equal(uris.size,2);
  for(const uri of uris) {
    const {contents:[doc]}=await client.readResource({uri});
    assert.equal(doc.mimeType,"text/html;profile=mcp-app");
    const digest=createHash("sha256").update(doc.text).digest("hex").slice(0,16);
    assert(uri.endsWith(digest+".html"));
    assert(doc.text.includes("containerDimensions"));
    console.log("PASS",uri);
  }
  const invalid=await client.callTool({name:"evaluate_hand_eye_calibration",arguments:{}});
  assert.equal(invalid.isError,true);
  console.log("PASS missing measurements rejected. No account, quote or submission calls.");
} finally {await client.close();}
