---
title: runsetup
description: 介绍仿真中 `runsetup` 命令的用途、语法和示例。
keywords: runsetup,Simulation,仿真
businessId: Script-Commands_runsetup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runsetup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Runs the setup script in the structure group or analysis group.
This function can force setup script to be executed immediately.  
For analysis groups, only FDTD and FDFD are supported.

**Syntax**
|Code|Function|
|:---|:---|
|`runsetup;`|Runs the setup script in the structure group or analysis group.|

**See also**
[`runanalysis`](runanalysis-zh.md)
