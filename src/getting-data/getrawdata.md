---
title: getrawdata
description: Gets raw data from the designated object.
keywords: getrawdata,Getting Data,数据获取
businessId: Script-Commands_getrawdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getrawdata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets raw data from the designated object.

**Syntax**
|Code	|Function|
|:---|:---|
|`getrawdata`|Lists all the raw data that can be gained from the selected object.|
|`getrawdata('obj_name', 'data_name');`|Gets raw data *'data_name'* from the designated object named *'obj_name'* .|

**Example**
```msf
select('FDTD::FDFP Monitor');
getrawdata

```

Result:
```msf
val =
dx
dy
dz
f
lambda
simulation_dimension
simulation_type
spatial_type
x
y
z  
```
**See also**
[`getdata`](getdata.md)
