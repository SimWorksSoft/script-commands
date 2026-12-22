---
title: gratingvector
description: 介绍函数中 `gratingvector` 命令的用途、语法和示例。
keywords: gratingvector,Functions,函数
businessId: Script-Commands_gratingvector
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingvector

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

返回所有物理光栅衍射级的相对强度，并以直角坐标系返回矢量场信息。这在研究偏振效应时非常有用。数据已归一化，使得所有光栅衍射级上 $|Ex|^2+|Ey|^2+|Ez|^2$ 的总和等于 1。

**语法**

|代码|功能|
|:----------------------------------:|:----------------------------------:|
|`[Ex,Ey,Ez]=gratingvector(myname,K,f_ind,index);`|返回名为 "myname" 的 FDFP 监视器中所有物理光栅衍射级的强度，输出采用直角坐标系。|

上表中各参数的含义与 `grating` 函数相同。

**示例**

```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Ex,Ey,Ez] = gratingvector(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Ex).^2+abs(Ey).^2+abs(Ez).^2 # gratingvector gives the same result as the grating function
                                 # when we calculate |Ex|^2+|Ey|^2+ |Ez|^2.
```

结果：

```msf
Ex =
   0.0472510232 +0.0842199759i
   0.0517839815 -  0.57081118i
    0.261147775 - 0.235296591i
   0.0517839815 -  0.57081118i
   0.0472510232 +0.0842199759i

Ey =
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i

Ez =
  -0.0814970775 -    0.144839i
  -0.0249681964 + 0.268593577i
-5.29711237e-17 -3.97206664e-17i
   0.0249681964 - 0.268593577i
   0.0814970775 +    0.144839i
G =
  0.0369457731
   0.401272904
   0.123562646
   0.401272904
  0.0369457731
val =
  0.0369457731
   0.401272904
   0.123562646
   0.401272904
  0.0369457731
```

**另见**

[`grating`](grating-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
