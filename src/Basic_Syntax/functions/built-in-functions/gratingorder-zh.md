---
title: gratingorder
description: 介绍函数中 `gratingorder` 命令的用途、语法和示例。
keywords: gratingorder,Functions,函数
businessId: Script-Commands_gratingorder
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingorder

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**Description**
Returns the vector of the grating order numbers(i.e. zero order, first order). This function can be used both in 2D and 3D simulation. The "m" can only be returned in 3D simulation.

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`n=gratingorder(myname,K,f_ind,index);`|Returns the vector of the grating order numbers for the first dimension. The "n" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[n,m]=gratingorder(myname,K,f_ind,index);`|Returns the vector of the grating order numbers for two dimensions. The "m" is returned in a $M\times P$ matrix where M is the number of grating orders, and P is the number of frequency points.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
# 3D simulation 
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=1;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
[n,m]=gratingorder(myname,K,f_ind,index)
```
Result:

```msf
n =
            -3
            -2
            -1
             0
             1
             2
             3

m =
            -3
            -2
            -1
             0
             1
             2
             3
```
**See also**
[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
