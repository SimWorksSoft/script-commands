---
title: gratingpolar
description: Returns the relative strength of all physical grating orders where vector field information is returned in spherical coordinates. This is useful when studying...
keywords: gratingpolar,Functions,函数
businessId: Script-Commands_gratingpolar
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingpolar

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the relative strength of all physical grating orders where vector field information is returned in spherical coordinates. This is useful when studying the polarization effects. The data is normalized such that the sum of $|E_r|^2+|E_{\theta}|^2+|E_{\phi}|^2$ over all grating orders equals 1. 

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`[Er,Et,Ep]=gratingpolar(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname". Output is in spherical coordinates.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Er,Et,Ep] = gratingpolar(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Er).^2+abs(Et).^2+abs(Ep).^2 # gratingpolar gives the same result as the grating function
                                 # when we calculate |Er|^2+|Et|^2+ |Ep|^2.
```

Result:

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
**See also**
[`grating`](grating.md), [`gratingvector`](gratingvector.md), [`gratingorder`](gratingorder.md), [`gratingu`](gratingu.md), [`gratingperiod`](gratingperiod.md), [`gratingordercount`](gratingordercount.md)
