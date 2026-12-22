---
title: gratingu
description: 介绍函数中 `gratingu` 命令的用途、语法和示例。
keywords: gratingu,Functions,函数
businessId: Script-Commands_gratingu
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingu

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

对于二维仿真，返回各光栅衍射级的角度向量（单位：度）；对于三维仿真，返回光栅衍射级方向单位矢量（u1 和 u2）。

**语法**

|代码|功能|
|:---|:---|
|`angle=gratingu(myname,K,f_ind,index);`|返回对应于第一维光栅衍射级次的角度向量。"angle" 以 $N\times P$ 矩阵返回，其中 $N$ 为光栅衍射级数，$P$ 为频率点数。|
|`[~,u1]=gratingu(myname,K,f_ind,index);`|返回对应于第一维光栅衍射级的方向单位矢量。"u1" 以 $N\times P$ 矩阵返回，其中 $N$ 为光栅衍射级数，$P$ 为频率点数。|
|`[~,~,u2]=gratingu(myname,K,f_ind,index);`|返回对应于第二维光栅衍射级的方向单位矢量。"u2" 以 $M\times P$ 矩阵返回，其中 $M$ 为光栅衍射级数，$P$ 为频率点数。|

上表中各参数的含义与 `grating` 函数相同。

**示例**

```msf
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=3;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
angle=gratingu(myname,K,f_ind,index)
[~,u1]=gratingu(myname,K,f_ind,index)
[~,~,u2]=gratingu(myname,K,f_ind,index)
```

结果：
```msf
angle =
   -58.9972809
   -25.3769335
             0
    25.3769335
    58.9972809

u1 =
  -0.857142857
  -0.428571429
             0
   0.428571429
   0.857142857

u2 =
  -0.857142857
  -0.428571429
             0
   0.428571429
   0.857142857
```

**另见**

[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
