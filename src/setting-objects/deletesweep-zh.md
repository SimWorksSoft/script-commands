---
title: deletesweep
description: 介绍对象设置中 `deletesweep` 命令的用途、语法和示例。
keywords: deletesweep,Setting Objects,对象设置
businessId: Script-Commands_deletesweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# deletesweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Deletes the parameter sweep, optimization, or S-matrix sweep named 'name', including its nested children.

**Syntax**
|Code|Function|
|:---|:---|
|`deletesweep('name');`|Deletes the sweep, optimization, or S-matrix sweep with the specified name.|

**Example**
```msf
deletesweep('width_sweep');
```

**See also**
[`addsweep`](addsweep-zh.md), [`insertsweep`](insertsweep-zh.md)
