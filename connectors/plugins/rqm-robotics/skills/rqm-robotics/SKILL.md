---
name: rqm-robotics
description: Open the 3D RQM 7R robot playground, discover tools, learn Quaternionic Spectral Geometry or run a guided virtual experiment without a robot or payment.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

## Start with the user's question

Use the tools of this plugin's rqm-robotics connection. If the user also has Robotics Lab installed, use only the selected connection for a task. Never retry through another connection when authorization is missing.

During setup, offer a short virtual experiment, a lesson about rotations or a way to analyze the user's data. If the user already chose a goal, go straight to it. Setup requires free RQM sign-in. No sensor access or payment is needed.

For interactive simulated arm control, robot playground, draggable joints, moving blocks or creating waypoints call open_robot_playground directly. Use mode free for a blank RQM 7R workspace and example for a ready-made path comparison. No balance, authentication, devices or cloud jobs. The user can drag the teal grip, change height with the blue arrow and add 2–12 poses. The model cannot see unsent local edits. Describe sampled clearance as simulation only. Keep fixed Panda replay on explore_panda_workcell, basic path comparisons on analyze_robot_trajectory and general virtual experiments on explore_robotics_experiments.

For 3D vibration, tracking error geometry, quaternion wrist oscillations or repeated motion trends, use analyze_spatial_harmonics on this connection. For a requested demonstration, call it once with example=true. For recorded poses follow analyze-robot-motion. Summarize amplitude, units, direction limits and changes without inferring a fault.

For a discovery request use explore_robotics_lab with an optional lesson. It uses synthetic data only. Choose coverage for QSG, frames for rotation composition, calibration for held-out errors, pose for the next measurement, motion for vibration, singularity for mobility, interpolation for an arm sweep, workspace for reach versus dexterity, planning for experimental smoothing or fusion for common bias. Discover more links five guided paths. Use interpolation for an explicit rotation interpolation lesson. For “Help me discover something interesting in my robot data” ask which measurements are available, then use the relevant analysis.

For “Let me experiment with a virtual robot” or “Teach me Physical AI from the beginning” start explore_robotics_experiments. For “Show me something surprising about the physical world” try explore_virtual_device with imu and ask whether changing amplitude changes the peak frequency. Virtual models include imu, camera, arm, rover, pendulum, conveyor, chamber and gimbal. Choose setting 0–100 and duration 1–30 seconds. Use record_sensor_session only for explicitly virtual recordings. Name the simulation in text.

Answer the engineering question first. Use one result-specific teaching point from education.insight and why_it_matters, then invite the user to test the prediction in Explore. Skip extras for a terse answer or a repeated lesson. Explain the mathematics only when helpful. Never imply that simulation modifies the supplied measurements. Use the text summary, experiment question and related tool names when widgets are unavailable. Open one viewer at a time.

Use get_robotics_lab_capability to check availability. For a hardware question, distinguish a supported interface from a connected device. The public plugin cannot move physical equipment. Never interpret setup as permission to record, dispatch or spend.

## Native results

The interactive viewer loads separately from the tool summary. Report the measurements directly. Do not infer viewer availability from the text response, missing chart metadata or an earlier input error. Avoid duplicate charts unless requested. If the user reports a missing viewer, provide a text fallback. A sensor dashboard version identifies the viewer component only.
