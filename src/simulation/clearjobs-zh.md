---
title: clearjobs
description: 介绍仿真中 `clearjobs` 命令的用途、语法和示例。
keywords: clearjobs,Simulation,仿真
businessId: Script-Commands_clearjobs
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# clearjobs

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`FDCharge`](https://simworks.net/solver/FDCharge)

**描述**

清除作业管理器中的仿真文件。

**语法**

|代码|功能|
|:---|:---|
|`clearjobs;`|清除作业管理器中的所有仿真文件。|
|`clearjobs('solver_type');`|清除作业管理器中指定求解器的仿真文件。|

**示例**

清除作业管理器中 FDE 求解器的仿真文件。

```msf
clearjobs('fde');
```

**另见**

[`addjob`](addjob-zh.md)
