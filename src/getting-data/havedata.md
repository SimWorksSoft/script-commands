---
title: havedata
description: Queries if the selected object(including solver, source, monitor, and analysis group) has the desired data.
keywords: havedata,Getting Data,数据获取
businessId: Script-Commands_havedata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# havedata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Queries if the selected object(including solver, source, monitor, and analysis group) has the desired data.

**Syntax**
|Code	|Function|
|:---|:---|
|`havedata`|Lists all the datasets that the selected object has.|
|`havedata('object_name', 'data_name');`| Returns 1 if the object named *'object_name'* has the data named 'data_name'.|

**Example**
Select the FDFP monitor in FDTD, then run the following code.

```msf
havedata()
```

Result:
```msf
val =
E (vector: Ex, Ey, Ez )  
H (vector: Hx, Hy, Hz )  
P (vector: Px, Py, Pz )  
power                  
T
```
**See also**
[`havesweepoptdata`](havesweepoptdata.md)
