---
title: runsweep
description: 介绍仿真中 `runsweep` 命令的用途、语法和示例。
keywords: runsweep,Simulation,仿真
businessId: Script-Commands_runsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

运行参数扫描。

**语法**

|代码|功能|
|:---|:---|
|`runsweep;`|按顺序运行所有参数扫描。|
|`runsweep('name');`|运行名为 `'name'` 的参数扫描。|

**示例**

运行 FDTD 中名为 `'Sweep_Test'` 的参数扫描。
```msf
runsweep('Sweep_Test');
```

**另见**

[`runanalysis`](runanalysis-zh.md)
