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
**Description**
Adds simulation file to the job manager queue.

**Syntax**
|Code|Function|
|:---|:---|
|`addjob('file_path', 'solver_type');`|Adds simulation file specified by *'file_path'* to the job manager queue.|

**Example**
Adds simulation file to job manager.
```msf
addjob('D:\test_file.mpps', 'FDTD');

```

**See also**
[`runjobs`](runjobs-zh.md)
