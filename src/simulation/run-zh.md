---
title: run
description: 介绍仿真中 `run` 命令的用途、语法和示例。
keywords: run,Simulation,仿真
businessId: Script-Commands_run
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# run

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

运行当前仿真。

**语法**

|代码|功能|
|:---|:---|
|`run;`|运行当前仿真。|

**示例**

假设在 FDTD 仿真环境中，运行当前工程并获取其仿真状态。

```msf
run;
getdata('FDTD','simulation status')  #returns 0/1/2/3/4/5, and the meanings are as follows.
# 0: the project has not been run before
# 1: finished all simulation time
# 2: manual stop
# 3: early shutoff
# 4: divergence
# 5: abnormal exit
```

**另见**

[`runjobs`](runjobs-zh.md), [`runanalysis`](runanalysis-zh.md)
