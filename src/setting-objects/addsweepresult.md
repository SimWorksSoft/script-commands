---
title: addsweepresult
description: Adds a result to a parameter sweep, or a figure-of-merit row to an optimization. It is invalid on an S-matrix sweep.
keywords: addsweepresult,Setting Objects,对象设置
businessId: Script-Commands_addsweepresult
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweepresult

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a result to a parameter sweep, or a figure-of-merit row to an optimization. It is invalid on an S-matrix sweep.

**Syntax**
|Code|Function|
|:---|:---|
|`addsweepresult('name', 'result_path');`|String form: with the default operations.|
|`addsweepresult('name', result);`|Struct form: the fields are listed in the result struct section.|

**Example 1**
```msf
# parameter sweep
res = struct;
res.Name = 'T';
res.Result = 'Objects::Monitor::T';
res.['Vector operation'] = 'None';
addsweepresult('width_sweep', res);
```

**Example 2**
```msf
# optimization
fom = struct;
fom.Optimize = true;
fom.Name = 'T';
fom.Result = 'Objects::Monitor::T';
fom.['Scalar operation'] = 'Abs';
fom.['Vector operation'] = 'None';
addsweepresult('optimization', fom);
```

**See also**
[`removesweepresult`](removesweepresult.md), [`setsweep`](setsweep.md), [`getsweepoptdata`](../getting-data/getsweepoptdata.md)
