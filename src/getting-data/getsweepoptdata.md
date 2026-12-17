---
title: getsweepoptdata
description: Gets result from the parameter sweep, optimization or s-matrix sweep. For S-Matrix sweeps, only FDTD and EME are supported.
keywords: getsweepoptdata,Getting Data,数据获取
businessId: Script-Commands_getsweepoptdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsweepoptdata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)

**Description**
Gets result from the parameter sweep, optimization or s-matrix sweep.
For S-Matrix sweeps, only FDTD and EME are supported.

**Syntax**
|Code	|Function
|:---|:---|
|`getsweepoptdata('sweep_name', 'dataset_name') `|Gets the dataset named *'dataset_name'*  from the parameter sweep, optimization, or s-matrix named *'sweep_name'* . |
|`getsweepoptdata('sweep_name', 'dataset_name', 'data_name') `|Gets the data named *'data_name'* in the dataset named *'dataset_name'* of the designated parameter sweep, optimization, or s-matrix sweep. |

**Example**
Get the data 'fom history' in the dataset 'fom history' from the optimization called 'new optimization'.
```msf
fom_history = getsweepoptdata('new_optimization', 'fom history', 'fom history');
```

**See also**
[`getdata`](getdata.md), [`getsweep`](../setting-objects/getsweep.md)
