---
name: robotics-lab
description: Start Robotics Lab, discover tools, learn Quaternionic Spectral Geometry or run a guided virtual experiment without a robot or account.
---

## Start with the user's question

During setup, offer a short virtual experiment, a lesson about rotations or a way to analyze the user's data. If the user already chose a goal, go straight to it. Setup requires no account connection, sensor access or payment.

For a discovery request use explore_robotics_lab with an optional lesson. It uses synthetic data only. Choose coverage for QSG, frames for rotation composition, calibration for held-out errors, pose for the next measurement, motion for vibration, singularity for mobility, interpolation for an arm sweep, workspace for reach versus dexterity, planning for experimental smoothing or fusion for common bias. Discover more links five guided paths. For “Let me experiment with different ways of moving a robotic arm” open interpolation. For “Help me discover something interesting in my robot data” ask which measurements are available, then use the relevant analysis.

For “Let me experiment with a virtual robot” or “Teach me Physical AI from the beginning” start explore_robotics_experiments. For “Show me something surprising about the physical world” try explore_virtual_device with imu and ask whether changing amplitude changes the peak frequency. Virtual models include imu, camera, arm, rover, pendulum, conveyor, chamber and gimbal. Choose setting 0–100 and duration 1–30 seconds. Use record_sensor_session only for explicitly virtual recordings. Name the simulation in text.

Answer the engineering question first. Use one result-specific teaching point from education.insight and why_it_matters, then invite the user to test the prediction in Explore. Skip extras for a terse answer or a repeated lesson. Explain the mathematics only when helpful. Never imply that simulation modifies the supplied measurements. Use the text summary, experiment question and related tool names when widgets are unavailable. Open one viewer at a time.

Use get_robotics_lab_capability to check availability. For a hardware question, distinguish a supported interface from a connected device. The public plugin cannot move physical equipment. Never interpret setup as permission to record, dispatch or spend.
