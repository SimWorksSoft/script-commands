---
title: switchtodesign
description: 介绍仿真中 `switchtodesign` 命令的用途、语法和示例。
keywords: switchtodesign,Simulation,仿真
businessId: Script-Commands_switchtodesign
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# switchtodesign

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**Description**

This command switches the software from the Run layout back to the Design layout.

If the user has enabled the **Clear simulation result when switch to design layout** option in Preferences, all simulation results will be automatically deleted upon switching.

**Syntax**

| Code | Function |
| :--- | :--- |
| `switchtodesign;` | Switches from the Run layout back to the Design layout |

**See also**
[`switchtorun`](switchtorun-zh.md)
