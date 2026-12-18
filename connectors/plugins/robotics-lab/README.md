# Robotics Lab 1.5.0 for Claude

![Robotics Lab gimbal](.claude-plugin/icon.png)

Choose a task in ordinary language. Seven skills cover getting started and virtual experiments, calibration and orientation, motion analysis, sensor connection, recorded signals, camera tasks, and optional Panda cloud jobs. The public service supports sensor observations and simulated camera movement only.

Start with “Let me experiment with a virtual robot.” Choose one of sixteen guided experiments. Play the trace, keep a baseline and adjust one variable. Compare the result and download a report. The studio includes an arm, a rover, a camera, a gimbal, an inertial sensor, a pendulum, a sorting conveyor and a thermal chamber. Projects persist when you save a local file.

For your own measurements, open a CSV or JSON file in the dashboard or use the separate local bridge. Only the local recorder can start a hardware recording. The virtual recorder generates a simulation.

Ask “Which of my sensors can I connect?” An operator selects one named measurement per channel in the offline Device Setup page. The separate bridge can share those channels with a local MCP client. An adapter describes a supported data format. Check compatibility with your exact equipment before connecting.

Ask “Show me something surprising about robot motion.” Explore a synthetic Panda configuration or see how three sensors can agree while missing the true angle by eight degrees. No robot, account or credits are needed for the ten CPU analyses and five guided learning paths.

Results keeps your measurements intact. Explore changes one simulated variable at a time. The mathematics explains the computation and its assumptions. Discover more opens related lessons. You can also ask for the answer in text.

Compare trajectories, frame transforms, calibration and orientation coverage. Rank proposed poses, inspect Jacobians and workspace samples, compare interpolation, generate simulated orientation paths and check sensor agreement. Harmonic ranking and smoothing are experimental. Analyses cannot authorize hardware or certify safety.

The optional Panda workcell is precomputed. Existing account services retain separate access and approval requirements.

## Physical AI Bridge

Download the optional bridge from [Robotics Lab](https://www.rqmtechnologies.com/robotics-lab). Local access requires operator-selected channels. Choose [Devices and approvals](https://account.rqmtechnologies.com/account/robotics/devices) to pair a read-only sensor or add a hosted simulated camera. Preview marker 7 in chat, review the task in your account, then execute the same approved simulation and inspect its evidence. In an enabled preview installation, a separately enrolled ROS 2 pan–tilt camera supports one supervised pose at a time. The operator reviews it in their account and confirms at the device. Check availability before use.

## Using Claude

Ask Claude to “Show the virtual inertial sensor and find its peak frequency.” With the default settings the peak is 4 Hz. Use Start and the replay slider to inspect each sample. The dashboard displays its own component version.

For a calibration example, ask “What changes when the wrist tilts around a second axis?” For measured data, include frame directions, metres, seconds and scalar-first quaternions (w, x, y, z). Label simulated and measured data separately.

Claude connects to the [hosted MCP service](https://jobs.rqmtechnologies.com/mcp/plugins/robotics-lab). Installing this plugin starts no local process. Of 50 tools, 29 are free without RQM sign-in. Ten device operations and eleven account and cloud operations use your selected account. Cloud planning requires availability, prepaid credits and separate human approval of the exact price and request. Recover interrupted jobs with their original identifiers. See the [privacy notice](PRIVACY.md).
