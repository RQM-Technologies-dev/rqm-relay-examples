---
name: analyze-sensor-sessions
description: Record an authorized local sensor session, replay or compare recorded signals, analyze vibration and spectra, or save an experiment report or project.
---

Use the host’s RQM connection for hosted tools, including free examples. If sign-in is required, guide the user to Connect, then Google sign-in or Create free RQM account. For email registration, verify the address, return to the same window, select I verified my email and review the connection. Never request passwords, verification links or tokens in chat. Resume the requested free tool after connection. Do not check balances, enroll projects or start purchases for onboarding. Sign-in never authorizes a paid action.

## Identify the source

Distinguish a supplied recording, a new local capture and a virtual trace. Use record_sensor_session only for explicitly simulated recordings. Never substitute a simulation when a hardware capture fails.

review_device_permissions explains policy only. A hardware recording requires a separate time-limited local grant covering the exact tags and duration. Review review_local_permissions when available before using record_local_session once for the requested scope. If unavailable, explain the local recorder in the bridge package. A local recording stays on the owner's computer. An incomplete or cancelled capture is never a success. Do not transfer files or change permissions automatically. No credential, token, grant file, private URL or raw configuration belongs in chat.

## Analyze the trace

Use analyze_spatial_harmonics for uniformly sampled 3D positions or quaternion poses and comparisons across repeated runs. Keep scalar signals on the sensor tools. Never pass acceleration readings as positions.

For real measurements each channel has tag, metric, unit and points of [seconds, value] in increasing order, 2–2048 samples. Use open_device_dashboard for 1–8 supplied channels, replay_sensor_session for playback, analyze_sensor_signal for the trend and spectrum, discover_physical_patterns for a measurement-based suggestion and compare_sensor_sessions for matching metrics and units. Compare paired RMS only for common times and time origins. Explain irregular sampling, possible aliasing, physical provenance and any gap. A spectral peak or flagged residual alone cannot establish a fault. generate_experiment_report returns a text report. manage_robotics_project opens local file controls. Only the user can save, restore or delete these files. Use the text results if downloads or cards are unavailable.

Explain one observation in terms of the measured data. For a signal peak, suggest changing one variable while keeping sample rate and duration fixed. For Cartesian robot paths, use trajectory analysis instead of treating coordinates as scalar sensors.

## Native results

The interactive viewer loads separately from the tool summary. Report the measurements directly. Do not infer viewer availability from the text response, missing chart metadata or an earlier input error. Avoid duplicate charts unless requested. If the user reports a missing viewer, provide a text fallback. A sensor dashboard version identifies the viewer component only.
