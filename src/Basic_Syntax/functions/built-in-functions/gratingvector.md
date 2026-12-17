---
title: gratingvector
description: Returns the relative strength of all physical grating orders where vector field information is returned in Cartesian coordinates. This is useful when studying...
keywords: gratingvector,Functions,函数
businessId: Script-Commands_gratingvector
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingvector

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the relative strength of all physical grating orders where vector field information is returned in Cartesian coordinates. This is useful when studying the polarization effects. The data is normalized such that the sum of $|Ex|^2+|Ey|^2+|Ez|^2$ over all grating orders equals 1. 

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`[Ex,Ey,Ez]=gratingvector(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname". Output is in Cartesian coordinates.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[Ex,Ey,Ez] = gratingvector(mname,K,f_index)
G = grating(mname,K,f_index)
abs(Ex).^2+abs(Ey).^2+abs(Ez).^2 # gratingvector gives the same result as the grating function
                                 # when we calculate |Ex|^2+|Ey|^2+ |Ez|^2.
```

Result:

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
**See also**
[`grating`](grating.md), [`gratingpolar`](gratingpolar.md), [`gratingorder`](gratingorder.md), [`gratingu`](gratingu.md), [`gratingperiod`](gratingperiod.md), [`gratingordercount`](gratingordercount.md)
