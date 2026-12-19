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
const channel = {tag:"demo",metric:"temperature",unit:"degC",points:[[0,21],[1,22],[2,24]]};
const cases = [
  ["get_robotics_lab_capability", {}, "free_analyses"],
  ["analyze_robot_trajectory", {example:true}, "4.2426"],
  ["analyze_orientation_coverage", {example:true}, "0.3333"],
  ["check_frame_chain", {data:{chain:[link("base","tool",[0.1,0,0]),link("tool","camera",[0,0.2,0])]}}, "[0.1, 0.2, 0]"],
  ["evaluate_hand_eye_calibration", {example:true}, "3.5355"],
  ...["recommend_next_orientation", "analyze_robot_singularities", "compare_rotation_interpolation",
      "analyze_workspace_geometry", "plan_orientation_path", "analyze_orientation_fusion"]
    .map(name => [name,{example:true},'"source":"example"']),
  ["explore_robotics_lab", {lesson:"coverage"}, "coverage"],
  ["explore_device_compatibility", {equipment:"arduino"}],
  ["diagnose_device_connection", {issue:"stale"}],
  ["inspect_device_documentation", {excerpt:"BLE characteristic"}],
  ["open_device_dashboard", {channels:[channel]}],
  ["record_sensor_session", {device:"imu"}],
  ["replay_sensor_session", {channel}],
  ["compare_sensor_sessions", {first:channel,second:channel}],
  ["analyze_sensor_signal", {channel}],
  ["discover_physical_patterns", {channel}],
  ["explore_virtual_device", {device:"imu"}],
  ["explore_robotics_experiments", {}],
  ["generate_experiment_report", {channel}],
  ["manage_robotics_project", {}],
  ["review_device_permissions", {}],
  ["explore_panda_workcell", {scenario:"obstacle"}, "58.94"],
  ["inspect_panda_trajectory", {scenario:"constrained",seconds:3}, "rejected"],
  ["validate_motion_request", {request:{}}, '"valid":false'],
];
try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint),options));
  const {tools} = await client.listTools();
  const free = cases.map(([name])=>name);
  assert.deepEqual([...free].sort(),[contract.discovery_tool,...contract.analysis_tools,...contract.demo_and_validation_tools,...contract.studio_tools].sort());
  assert.deepEqual(tools.map(t=>t.name).sort(),[...free,...contract.account_tools,...contract.device_tools].sort());
  for (const name of contract.device_tools) {
    assert.equal(tools.find(t=>t.name===name)._meta.securitySchemes[0].type,"oauth2",name);
  }
  const uris = new Set();
  for (const [name, args, expected] of cases) {
    const tool = tools.find(t=>t.name===name);
    assert.equal(tool.annotations.readOnlyHint,true);
    assert.deepEqual(tool._meta.securitySchemes,[{type:"noauth"}]);
    const result = await client.callTool({name,arguments:args});
    assert(!result.isError,name);
    const data = result.structuredContent;
    if (expected) assert(JSON.stringify(data).includes(expected),name);
    if (name === contract.discovery_tool) {
      assert.equal(data.actuation,false);
      assert.equal(data.device_bridge.hardware_enabled,false);
      assert.equal(data.device_bridge.execution,"simulation_only");
      assert.equal(data.device_bridge.hosted_pairing_available,true);
    }
    if (contract.studio_tools.includes(name)) {
      assert.equal(data.physical_execution,false,name);
      assert(result._meta["rqm/physical"],name);
    }
    if (name==="explore_virtual_device") assert.equal(data.measurement.peak_hz,4);
    if (name==="explore_robotics_experiments") assert.equal(data.experiments.length,16);
    assert(result.content.some(c=>c.type==="text"&&c.text.length>0),name);
    const path = contract.studio_tools.includes(name) ? "physical/1.4.0"
      : contract.analysis_tools.includes(name) || name==="explore_robotics_lab" ? "robotics-analysis/1.0.0"
      : name==="explore_panda_workcell" ? "robotics-lab/0.3.0" : null;
    if (path) {
      const uri = tool._meta.ui.resourceUri;
      assert(uri.startsWith("ui://rqm/" + path + "-"), name);
      uris.add(uri);
    }
    console.log("PASS",name);
  }
  assert.equal(uris.size,3);
  const logo = readFileSync(new URL("../tests/fixtures/branding/robotics-b5.png",import.meta.url)).toString("base64");
  for(const uri of uris) {
    const {contents:[doc]}=await client.readResource({uri});
    assert.equal(doc.mimeType,"text/html;profile=mcp-app");
    const digest=createHash("sha256").update(doc.text).digest("hex").slice(0,16);
    assert(uri.endsWith(digest+".html"));
    assert.equal(doc._meta.ui.domain,undefined);
    assert(doc.text.includes("data:image/png;base64," + logo));
    if (!uri.startsWith("ui://rqm/physical/")) assert(doc.text.includes("containerDimensions"));
    console.log("PASS",uri);
  }
  const invalid=await client.callTool({name:"evaluate_hand_eye_calibration",arguments:{}});
  assert.equal(invalid.isError,true);
  console.log("PASS missing measurements rejected. No account, quote or submission calls.");
} finally {await client.close();}
