---
title: getsweep
description: Gets a property from a parameter sweep, optimization, or S-matrix sweep.
keywords: getsweep,Setting Objects,对象设置
businessId: Script-Commands_getsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Gets a property from a parameter sweep, optimization, or S-matrix sweep.

**Syntax**
|Code|Function|
|:---|:---|
|`getsweep('name')`|Lists the readable properties of 'name'.|
|`out = getsweep('name', 'property_name');`|Returns one top-level property.|
|`out = getsweep('name', 'parameter_or_result_name');`|Returns a struct of that row, including Name, Parameters, and Type.|
|`out = getsweep('name', 'parameter_or_result_name', 'field');`|Returns one field of that row.|

**Example**
```msf
getsweep('width_sweep');
n = getsweep('width_sweep', 'number of points');
s = getsweep('width_sweep', 'width');            # struct of the parameter named 'width'
a = getsweep('width_sweep', 'width', 'Start');
```

**See also**
[`setsweep`](setsweep.md), [`getsweepoptdata`](../getting-data/getsweepoptdata.md)
