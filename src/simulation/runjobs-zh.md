---
title: runjobs
description: 介绍仿真中 `runjobs` 命令的用途、语法和示例。
keywords: runjobs,Simulation,仿真
businessId: Script-Commands_runjobs
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runjobs

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`FDCharge`](https://simworks.net/solver/FDCharge)

**描述**

运行当前作业管理器队列中的仿真文件。

**语法**

|代码|功能|
|:---|:---|
|`runjobs;`|运行当前仿真工程中已激活求解器的作业。若没有已激活的求解器，则运行 FDTD 求解器的作业。|
|`runjobs('solver_type');`|运行作业管理器队列中指定求解器的仿真文件。|
|`runjobs('solver_type', parallel_set)`|运行作业管理器队列中指定求解器的仿真文件。若 *parallel_set* 为 0，则以单进程模式运行作业；若 *parallel_set* 为 1，则使用作业管理器中指定的并行设置运行作业。|

**另见**

[`addjob`](addjob-zh.md)
