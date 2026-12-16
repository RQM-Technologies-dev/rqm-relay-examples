# Robotics Lab

![Robotics Lab gimbal](.claude-plugin/icon.png)

Compare a robot’s recorded path with its plan. Find where the largest error occurred, check whether it repeats at a particular frequency, or trace an unexpected offset through a camera mount. The four numerical analyses accept measurements from different robots and simulators.

## Try a free example

Ask Claude one question at a time.

- “Compare the planned and recorded paths in the synthetic example. What is the peak frequency?”
- “Show how a wrist can rotate 270° and still miss an axis. Explain the QSG measurements.”
- “My tool is 10 cm along base X and my camera is 20 cm along tool Y. Both rotations are identity. Where is the camera in the base frame?”
- “Show the held-out errors in the hand–eye calibration example.”
- “Replay the Panda obstacle example and explain the modeled clearance.”

The first example has 128 samples and a peak at 4 Hz. Switch between the error and spectrum views where supported. Claude can also report the values in text. Quaternionic Spectral Geometry (QSG) describes the distribution of rotations. A separate axis-excitation calculation ranks candidate orientations. Panda is an optional, precomputed 3D demonstration.

## Bring your own measurements

Provide positions in metres, timestamps in seconds, and unit quaternions in scalar-first order (w, x, y, z). Include frame names and transform directions. Ask Claude to check the inputs before analysis. For a single result, include only the measurements necessary for that question.

## Connection and limits

This plugin contains instructions and a remote HTTP MCP configuration. It installs no local server, shell command or background process. Claude sends selected tool arguments to [RQM Robotics Lab](https://jobs.rqmtechnologies.com/mcp/plugins/robotics-lab). RQM returns numerical results and, for supported tasks, an interactive view. See the [privacy notice](PRIVACY.md).

The four analyses, Panda replay, sample inspection and draft checks run without RQM sign-in or payment. Separate account operations require authorization. Paid planning depends on availability, prepaid credits, owner policy and human approval in the RQM account. An interrupted run must be recovered using its original identifiers. For an earlier catalog job, use the connection where the job originated.

No tool operates a physical robot or certifies real-world safety. Report product issues through [support](https://github.com/RQM-Technologies-dev/rqm-relay-examples/issues) without private data.
