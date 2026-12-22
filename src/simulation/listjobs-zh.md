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

**描述**

列出作业管理器队列中的仿真文件。

**语法**

|代码|功能|
|:---|:---|
|`L = listjobs;`|列出作业管理器队列中的所有仿真文件。|
|`L = listjobs('solver_type');`|列出作业管理器队列中指定求解器的所有仿真文件。|

**示例**

```msf
L = listjobs('fdtd');

L

```
结果：
```msf
L =
fdtd:                      
F:/fdtd_project_test.mpps
```

**另见**

[`clearjobs`](clearjobs-zh.md), [`addjob`](addjob-zh.md)
