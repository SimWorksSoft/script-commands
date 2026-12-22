---
title: addjob
description: 介绍仿真中 `addjob` 命令的用途、语法和示例。
keywords: addjob,Simulation,仿真
businessId: Script-Commands_addjob
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addjob

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`FDCharge`](https://simworks.net/solver/FDCharge)

**描述**

将仿真文件添加到作业管理器队列中。

**语法**

|代码|功能|
|:---|:---|
|`addjob('file_path', 'solver_type');`|将由 *'file_path'* 指定的仿真文件添加到作业管理器队列中。|

**示例**

将仿真文件添加到作业管理器。
```msf
addjob('D:\test_file.mpps', 'FDTD');

```

**另见**

[`runjobs`](runjobs-zh.md)
