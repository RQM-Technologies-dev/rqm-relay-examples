# RQM Robotics for Claude

Claude can list tools before you sign in. Running a hosted tool, including a free example, requires a free RQM account. Free tools require no card or credits.

When Claude asks you to connect, choose **Connect**. In the RQM window, sign in with Google or email. New email users can choose **Create free RQM account**, verify their address and return to choose **I verified my email**. Review the permissions before choosing **Allow connection**. Keep passwords, verification links and tokens out of chat. Paid jobs require separate approval.

Build a robot path in 3D, compare it with a baseline, or diagnose a sensor trace. RQM Robotics 1.7.8 can read paired sensor measurements and simulate camera motion. It cannot move a physical robot or camera. Use one plugin connection per task.

## Try it with a free account

- “Show me the synthetic spatial harmonics example with wrist motion and three sessions.” Rotate the 8 Hz position error ellipse, check the 24 Hz direction warning, inspect tracking error magnitude, compare AC RMS across runs and switch to the 5 Hz wrist spectrum.
- “Open the RQM 7R playground in free mode.” Drag the teal grip, move a block and add two poses. Replay the path. The arm is a simulation.
- “Show the RQM 7R path comparison example.” Switch between the direct sweep and raised waypoint. Edit a waypoint and replay. Sampled clearance does not establish physical safety.
- “Show a virtual IMU and find its peak frequency.” The default example peaks at 4 Hz. Open Spectrum and compare it with the trace.

The playground edits stay in the viewer. Describe your changes if you want Claude to discuss them. A simulation does not start a cloud job or control hardware.

## Compare recorded motion

Supply 16–512 uniformly spaced poses in one right-handed frame. Use seconds, metres and scalar-first unit quaternions. Include a synchronized plan for tracking error. A comparison can include up to five earlier runs, oldest first, with matching channels, plan, frame, rate and length. Check load and speed before attributing changes to the machine. Motion trends alone cannot establish a mechanical fault. The tool neither records nor stores a history.

## If a viewer is missing

Ask for a text summary. Check that RQM Robotics is enabled in a new conversation and the selected connection offers open_robot_playground. For sign-in problems, check the selected account. For interrupted jobs, recover the original submission before trying anything else. Use the support option in the RQM Robotics listing for public issues and omit private records.

## What Claude can send, change and spend

- **Analysis and files.** Claude sends selected measurements, scenes and instructions to the hosted RQM Robotics service for analysis. You can generate virtual recordings, compare sessions, edit project data and export reports or project files. Review measurements before sharing them.
- **Paired sensors.** Claude can read the latest observation shared with the selected account. Pairing a sensor never enables commands or starts a recording.
- **Hosted camera simulation.** Claude can preview centering a virtual marker and request your approval. RQM stores the simulation goal, approval and evidence. After you approve the specific task in your account, ask Claude to run it. You can check progress, cancel or compare the simulated outcome with the goal.
- **Optional paid Panda cloud planning.** This computes a trajectory for a virtual model. It cannot send commands to a robot. Claude can read your balance, send a scene for a quote, request account approval and submit a job to a compute provider. Submission can reserve and spend prepaid RQM credits up to the exact maximum price you approve in your account. Claude can recover or resolve a reservation, request cancellation and retrieve job status, results, artifacts and receipts. Confirm termination and release of funds before assuming cancellation is complete. The plugin cannot buy credits or change spending limits.

Start with “Let me experiment with a virtual robot.” Choose one of sixteen guided experiments. Play the trace, keep a baseline and adjust one variable. Compare the result and export a report. The studio includes an arm, a rover, a camera, a gimbal, an inertial sensor, a pendulum, a sorting conveyor and a thermal chamber. Projects persist when you save a local file.

For your own measurements, open a CSV or JSON file in the dashboard or request a reading from a paired sensor. Only the local recorder can start a hardware recording. The virtual recorder generates a simulation.

Ask “Which of my sensors can I connect?” An operator selects one named measurement per channel in the offline Device Setup page. Claude can read only channels shared with the selected account through the hosted service. An adapter describes a supported data format. Check compatibility with your exact equipment before connecting.

Ask “Show me something surprising about robot motion.” Explore a synthetic Panda configuration or see how three sensors can agree while missing the true angle by eight degrees. No robot or credits are needed for the eleven CPU analyses and five guided learning paths.

Results keeps your measurements intact. Explore changes one simulated variable at a time. The mathematics explains the computation and its assumptions. Discover more opens related lessons. You can also ask for the answer in text.

Compare trajectories, frame transforms, calibration and orientation coverage. Rank proposed poses, inspect Jacobians and workspace samples, compare interpolation, generate simulated orientation paths and check sensor agreement. Harmonic ranking and smoothing are experimental. Analyses cannot authorize hardware or certify safety.

The optional Panda workcell is precomputed. Existing account services retain separate access and approval requirements.

## Paired devices

In your RQM account, open **Devices and approvals** to pair a read-only sensor or add a hosted simulated camera. Try “Show me the latest reading from my paired sensor” or “Preview centering the marker in my simulated camera.” For the camera, check the proposed motion and expiry, then request approval if you want to proceed. After approving in your account, ask Claude to run that same simulation and show the remaining marker error.

## Using Claude

Ask Claude to “Show the virtual inertial sensor and find its peak frequency.” With the default settings the peak is 4 Hz. Use Start and the replay slider to inspect each sample. The dashboard displays its own component version.

For a calibration example, ask “What changes when the wrist tilts around a second axis?” For measured data, include frame directions, metres, seconds and scalar-first quaternions (w, x, y, z). Label simulated and measured data separately.

Claude connects to the hosted RQM Robotics service. You can inspect the server address in the connector details. The plugin starts no local process. Of 52 tools, 31 are free with RQM sign-in. Ten device operations and eleven account and cloud operations use your selected account. Cloud planning requires availability, prepaid credits and separate human approval of the exact price and request. Recover interrupted jobs with their original identifiers. The [RQM Robotics privacy notice](PRIVACY.md) covers sign-in, usage counts, playground edits and comparisons with earlier recordings.
