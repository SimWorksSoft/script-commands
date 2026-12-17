---
title: gratingu
description: Returns the angle vector of each grating order, in degrees, for 2D simulations. Or returns the grating order direction unit vectors(u1 and u2) for 3D...
keywords: gratingu,Functions,函数
businessId: Script-Commands_gratingu
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingu

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the angle vector of each grating order, in degrees, for 2D simulations. Or returns the grating order direction unit vectors(u1 and u2) for 3D simulation. 

**Syntax**

|Code|Function|
|:---|:---|
|`angle=gratingu(myname,K,f_ind,index);`|Returns the angle vector corresponding to the grating order numbers for the first dimension. The "angle" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[~,u1]=gratingu(myname,K,f_ind,index);`|Returns the direction unit vectors corresponding to the grating order for the first dimension. The "u1" is returned in a $N\times P$ matrix where N is the number of grating orders, and P is the number of frequency points.|
|`[~,~,u2]=gratingu(myname,K,f_ind,index);`|Returns the direction unit vectors corresponding to the grating order for the 2nd dimension. The "u2" is returned in a $M\times P$ matrix where M is the number of grating orders, and P is the number of frequency points.|

The meanings of the parameters in the above tabulation are same as grating function.

**Example**

```msf
myname="FDTD::trans";   # FDFP monitor name
K=[0,0,0];  #Bloch vector of the injected source
f_ind=3;    #the index of the desired frequency point
index=3.5;  #the index of the material to use for the projection
angle=gratingu(myname,K,f_ind,index)
[~,u1]=gratingu(myname,K,f_ind,index)
[~,~,u2]=gratingu(myname,K,f_ind,index)
```

Result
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

**See also**
[`grating`](grating.md), [`gratingvector`](gratingvector.md), [`gratingpolar`](gratingpolar.md), [`gratingorder`](gratingorder.md), [`gratingperiod`](gratingperiod.md), [`gratingordercount`](gratingordercount.md)
