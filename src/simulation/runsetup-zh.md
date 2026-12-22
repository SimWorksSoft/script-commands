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

**描述**

运行结构组或分析组中的设置脚本。
该函数可强制立即执行设置脚本。
对于分析组，仅支持 FDTD 和 FDFD。

**语法**

|代码|功能|
|:---|:---|
|`runsetup;`|运行结构组或分析组中的设置脚本。|

**另见**

[`runanalysis`](runanalysis-zh.md)
