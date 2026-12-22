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

**描述**

返回光栅衍射级次编号（例如 0 级、1 级）组成的向量。该函数可用于二维和三维仿真。"m" 仅在三维仿真中返回。

**语法**

|代码|功能|
|:----------------------------------:|:----------------------------------:|
|`n=gratingorder(myname,K,f_ind,index);`|返回第一维的光栅衍射级次向量。"n" 以 $N\times P$ 矩阵返回，其中 $N$ 为光栅衍射级数，$P$ 为频率点数。|
|`[n,m]=gratingorder(myname,K,f_ind,index);`|返回两个维度的光栅衍射级次向量。"m" 以 $M\times P$ 矩阵返回，其中 $M$ 为光栅衍射级数，$P$ 为频率点数。|

上表中各参数的含义与 `grating` 函数相同。

**示例**

```msf
# 3D simulation 
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=1;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
[n,m]=gratingorder(myname,K,f_ind,index)
```
结果：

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

**另见**

[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
