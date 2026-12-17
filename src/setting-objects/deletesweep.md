---
title: deletesweep
description: Deletes the parameter sweep, optimization, or S-matrix sweep named 'name', including its nested children.
keywords: deletesweep,Setting Objects,对象设置
businessId: Script-Commands_deletesweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# deletesweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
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
[`addsweep`](addsweep.md), [`insertsweep`](insertsweep.md)
