---
title: gratingpolar
description: 介绍函数中 `gratingpolar` 命令的用途、语法和示例。
keywords: gratingpolar,Functions,函数
businessId: Script-Commands_gratingpolar
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingpolar

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

返回所有物理光栅衍射级的相对强度，并以球坐标系返回矢量场信息。这在研究偏振效应时非常有用。数据已归一化，使得所有光栅衍射级上 $|E_r|^2+|E_{\theta}|^2+|E_{\phi}|^2$ 的总和等于 1。

**语法**

|代码|功能|
|:----------------------------------:|:----------------------------------:|
|`[Er,Et,Ep]=gratingpolar(myname,K,f_ind,index);`|返回名为 "myname" 的 FDFP 监视器中所有物理光栅衍射级的强度，输出采用球坐标系。|

上表中各参数的含义与 `grating` 函数相同。

**示例**

```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Er,Et,Ep] = gratingpolar(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Er).^2+abs(Et).^2+abs(Ep).^2 # gratingpolar gives the same result as the grating function
                                 # when we calculate |Er|^2+|Et|^2+ |Ep|^2.
```

结果：

```msf
Er =
  -0.0419574402 +0.0158414336i
    0.292753618 + 0.076306164i
5.80038415e-18 +1.77830992e-17i
   -0.292753618 - 0.076306164i
   0.0419574402 -0.0158414336i

Et =
 -0.0248656245 +0.00813802798i
    -0.24094981 -0.0631413769i
    0.817516808 - 0.138320454i
    -0.24094981 -0.0631413769i
 -0.0248656245 +0.00813802798i

Ep =
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
              0 +           0i
G =
 0.00269590458
   0.153570956
   0.687466279
   0.153570956
 0.00269590458
val =
 0.00269590458
   0.153570956
   0.687466279
   0.153570956
 0.00269590458
```

**另见**

[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
