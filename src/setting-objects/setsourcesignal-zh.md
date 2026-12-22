---
title: setsourcesignal
description: 介绍对象设置中 `setsourcesignal` 命令的用途、语法和示例。
keywords: setsourcesignal,Setting Objects,对象设置
businessId: Script-Commands_setsourcesignal
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setsourcesignal

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**

为现有光源指定用户自定义的时域信号。该命令不会创建新光源，而是修改已添加到仿真中的光源波形。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `setsourcesignal('name', t, amplitude, phase);` | 设置名为 `"name"` 的光源的时域信号。`t`、`amplitude` 和 `phase` 为长度相同的一维向量。中心频率和带宽将根据时域信号自动估算。 |
| `setsourcesignal('name', t, amplitude, phase, fcentre, bandwidth);` | 允许精确指定用于所有仿真的中心频率 `fcentre` 和带宽 `bandwidth`（单位：Hz）。这些值用于材料拟合、网格计算以及光源限制。 |

**示例**

创建一个调制高斯脉冲并将其应用于现有光源：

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

**另见**
[`addimportsource`](addimportsource-zh.md)
