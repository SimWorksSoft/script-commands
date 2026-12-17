---
title: gratingordercount
description: 介绍函数中 `gratingordercount` 命令的用途、语法和示例。
keywords: gratingordercount,Functions,函数
businessId: Script-Commands_gratingordercount
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingordercount

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**Description**
Returns the total number of supported grating numbers.

**Syntax**

|Code|Function|
|:---|:---|
|`Count=gratingordercount(myname,K,f_ind,index)`|Returns the total number of supported grating orders.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**

```msf
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=[1,2,3];    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
Count=gratingordercount(myname,K,f_ind,index)
```

Result
```msf
Count =
           145
            37
            21
```

**See also**
[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md)
