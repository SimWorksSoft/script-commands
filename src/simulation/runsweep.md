---
title: runsweep
description: Runs the sweep.
keywords: runsweep,Simulation,仿真
businessId: Script-Commands_runsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Runs the sweep.

**Syntax**
|Code|Function|
|:---|:---|
|`runsweep;`|Runs all parameter sweeps sequentially.|
|`runsweep('name');`|Runs the sweep named 'name'.|

**Example**
Runs the parameter sweep named 'Sweep_Test' in FDTD.
```msf
runsweep('Sweep_Test');
```

**See also**
[`runanalysis`](runanalysis.md)
