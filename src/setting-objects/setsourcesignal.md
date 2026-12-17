---
title: setsourcesignal
description: Assigns a user‑defined time‑domain signal to an existing source. This command does not create a new source; it modifies the waveform of a source that has...
keywords: setsourcesignal,Setting Objects,对象设置
businessId: Script-Commands_setsourcesignal
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setsourcesignal

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD)

**Description**

Assigns a user‑defined time‑domain signal to an existing source. This command does not create a new source; it modifies the waveform of a source that has already been added to the simulation.

**Syntax**

| Code | Function |
| :--- | :--- |
| `setsourcesignal('name', t, amplitude, phase);` | Sets the time domain signal of source named "name". `t`, `amplitude`, and `phase` are 1D vectors with the same length. The center frequency and bandwidth are automatically estimated from the time signal. |
| `setsourcesignal('name', t, amplitude, phase, fcentre, bandwidth);` | Allows you to specify the precise center frequency `fcentre` and `bandwidth` (in Hz) that will be used for all simulations. These values are used for materials fits, calculating the mesh, and source limits. |

**Example**

Create a modulated Gaussian pulse and apply it to an existing source:

```msf
# Add FDTD solver and plane wave source
addfdtd(0,0,0);
addplane(0,0,0);
set('name','plane');     

# Define time parameters and pulse shaping
dt = 1e-15;
t = 0:dt:200e-15;                   # Time vector from 0, ensures zero initial field
f0 = 300e12;                         # Center frequency
sigma = 8e-15;                       # Pulse width (half-width)
delay1 = 30e-15;                     # Delay of first pulse
delay2 = 70e-15;                     # Delay of second pulse

# Generate double-Gaussian envelope and normalize
amplitude = exp(-((t-delay1)/sigma).^2) + exp(-((t-delay2)/sigma).^2);
amplitude = amplitude / max(amplitude);

# Carrier phase (linear modulation)
phase = 2*pi*f0*t;

# Apply custom time signal to the source
setsourcesignal('FDTD::plane', t, amplitude, phase);
```

**See also**
[`addimportsource`](addimportsource.md)
