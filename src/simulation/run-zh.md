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
**Description**
Runs the current simulation.

**Syntax**
|Code|Function|
|:---|:---|
|`run;`|Runs the current simulation.|

**Example**
Suppose in FDTD simulation environment, run the current project and get its simulation status.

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

**See also**
[`runjobs`](runjobs-zh.md), [`runanalysis`](runanalysis-zh.md)
