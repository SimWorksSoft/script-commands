---
title: listjobs
description: 介绍仿真中 `listjobs` 命令的用途、语法和示例。
keywords: listjobs,Simulation,仿真
businessId: Script-Commands_listjobs
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# listjobs

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`FDCharge`](https://simworks.net/solver/FDCharge)
**Description**
Lists simulation files in the job manager queue.

**Syntax**
|Code|Function|
|:---|:---|
|`L = listjobs;`|Lists all simulation files in the job manager queue.|
|`L = listjobs('solver_type');`|Lists all simulation files of designated solver in the job manager queue.|

**Example**

```msf
L = listjobs('fdtd');

L

```
Result :
```msf
L =
fdtd:                      
F:/fdtd_project_test.mpps
```

**See also**
[`clearjobs`](clearjobs-zh.md), [`addjob`](addjob-zh.md)
