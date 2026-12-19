# Robotics Lab 1.5.3 for Claude

![Robotics Lab gimbal](.claude-plugin/icon.png)

Choose a task in ordinary language. Seven skills cover getting started and virtual experiments, calibration and orientation, motion analysis, sensor connection, recorded signals, camera tasks, and optional Panda cloud jobs. Ordinary sensor channels are read-only. Camera tasks and paid planning jobs can change device or account state.

## What Claude can send, change and spend

- **Analysis and files.** Claude sends selected measurements, scenes and instructions to Robotics Lab for analysis. You can generate virtual recordings, compare sessions, edit project data and export reports or project files. Review measurements before sharing them.
- **Camera tasks.** Claude can read paired devices, submit a target, create a task preview, request operator approval, execute or cancel the task, and retrieve status and results. RQM stores the task and its evidence. Public camera tasks are simulations. On separately commissioned systems, dispatch can move a real ROS 2 pan–tilt camera. Each pose requires account approval, an explicit dispatch request and local operator confirmation. A cancellation request cannot guarantee a physical stop.
- **Paid Panda cloud planning.** Claude can read your balance, send a scene for a quote, request account approval and submit a job to a compute provider. Submission can reserve and spend prepaid RQM credits up to the exact maximum price you approve in your account. Claude can recover or resolve a reservation, request cancellation and retrieve job status, results, artifacts and receipts. Confirm termination and release of funds before assuming cancellation is complete. The plugin cannot buy credits or change spending limits.

Start with “Let me experiment with a virtual robot.” Choose one of sixteen guided experiments. Play the trace, keep a baseline and adjust one variable. Compare the result and download a report. The studio includes an arm, a rover, a camera, a gimbal, an inertial sensor, a pendulum, a sorting conveyor and a thermal chamber. Projects persist when you save a local file.

For your own measurements, open a CSV or JSON file in the dashboard or request a reading from a paired sensor. Only the local recorder can start a hardware recording. The virtual recorder generates a simulation.

Ask “Which of my sensors can I connect?” An operator selects one named measurement per channel in the offline Device Setup page. Claude can read only channels shared with the selected account through the hosted service. An adapter describes a supported data format. Check compatibility with your exact equipment before connecting.

Ask “Show me something surprising about robot motion.” Explore a synthetic Panda configuration or see how three sensors can agree while missing the true angle by eight degrees. No robot, account or credits are needed for the ten CPU analyses and five guided learning paths.

Results keeps your measurements intact. Explore changes one simulated variable at a time. The mathematics explains the computation and its assumptions. Discover more opens related lessons. You can also ask for the answer in text.

Compare trajectories, frame transforms, calibration and orientation coverage. Rank proposed poses, inspect Jacobians and workspace samples, compare interpolation, generate simulated orientation paths and check sensor agreement. Harmonic ranking and smoothing are experimental. Analyses cannot authorize hardware or certify safety.

The optional Panda workcell is precomputed. Existing account services retain separate access and approval requirements.

## Paired devices

Choose [Devices and approvals](https://account.rqmtechnologies.com/account/robotics/devices) to pair a read-only sensor or add a hosted simulated camera. Preview marker 7 in chat, review the task in your account, then execute the same approved simulation and inspect its evidence. In an enabled preview installation, a separately enrolled ROS 2 pan–tilt camera supports one supervised pose at a time. The operator reviews it in their account and confirms at the device. Check availability before use.

## Using Claude

Ask Claude to “Show the virtual inertial sensor and find its peak frequency.” With the default settings the peak is 4 Hz. Use Start and the replay slider to inspect each sample. The dashboard displays its own component version.

For a calibration example, ask “What changes when the wrist tilts around a second axis?” For measured data, include frame directions, metres, seconds and scalar-first quaternions (w, x, y, z). Label simulated and measured data separately.

Claude connects to the [hosted MCP service](https://jobs.rqmtechnologies.com/mcp/plugins/robotics-lab). Installing this plugin starts no local process. Of 50 tools, 29 are free without RQM sign-in. Ten device operations and eleven account and cloud operations use your selected account. Cloud planning requires availability, prepaid credits and separate human approval of the exact price and request. Recover interrupted jobs with their original identifiers. See the [privacy notice](PRIVACY.md).
