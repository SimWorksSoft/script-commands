---
title: gratingperiod
description: Returns the grating period (i.e. the simulation span) used in the grating calculations.
keywords: gratingperiod,Functions,函数
businessId: Script-Commands_gratingperiod
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingperiod

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the grating period (i.e. the simulation span) used in the grating calculations.

**Syntax**

|Code|Function|
|:---|:---|
|`d1=gratingperiod(myname);`|Returns the period for the first dimension(2D and 3D).|
|`[d1,d2]=gratingperiod(myname);`|Returns the period for the 1st and 2nd dimension(3D only).|

The meanings of the parameter in the above tabulation is illustrated as following:
|name|type|default|description|
|:---|:---|:---|:---|
|mname|string|-|The name of the FDFP monitor|

**Example**

```msf
[d1,d2]=gratingperiod(myname)
```
Result
```msf
d1 =
         2e-07

d2 =
         2e-07
```

**See also**
[`grating`](grating.md), [`gratingvector`](gratingvector.md), [`gratingpolar`](gratingpolar.md), [`gratingorder`](gratingorder.md), [`gratingu`](gratingu.md), [`gratingordercount`](gratingordercount.md)
