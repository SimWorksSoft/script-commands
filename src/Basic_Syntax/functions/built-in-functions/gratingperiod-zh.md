---
title: gratingperiod
description: 介绍函数中 `gratingperiod` 命令的用途、语法和示例。
keywords: gratingperiod,Functions,函数
businessId: Script-Commands_gratingperiod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingperiod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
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
[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingordercount`](gratingordercount-zh.md)
