---
title: switchtorun
description: 介绍仿真中 `switchtorun` 命令的用途、语法和示例。
keywords: switchtorun,Simulation,仿真
businessId: Script-Commands_switchtorun
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# switchtorun

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**Description**

Executing this command switches the interface from the Design layout to the Run layout.

In the Run layout, all commands that modify model objects (such as `set`, `add`, `setnamed`, `delete`, and `disable`) are disabled.

**Syntax**

| Code | Function |
| :--- | :--- |
| `switchtorun;` | Switches from the Design layout to the Run layout. |

**See also**
[`switchtodesign`](switchtodesign-zh.md)
