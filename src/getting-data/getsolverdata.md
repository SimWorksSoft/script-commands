---
title: getsolverdata
description: Gets data in current solvers.
keywords: getsolverdata,Getting Data,数据获取
businessId: Script-Commands_getsolverdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsolverdata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets data in current solvers.

**Syntax**
|Code|Function|
|:---|:---|
|`getsolverdata('solver_results');`|Gets data in the current solver.|

**Example**
Get the data named 'dimension' from the 3D FDTD solver.  
```msf
dim=getsolverdata('dimension')

dim
```
Result:
```msf
dim =
             3
```
**See also**
[`getdata`](getdata.md)
