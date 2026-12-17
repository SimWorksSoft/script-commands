---
title: grating
description: Returns the fraction of transmitted power to each physical grating orders for a given simulation. Results are normalized such that the sum of all the orders is...
keywords: grating,Functions,函数
businessId: Script-Commands_grating
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# grating

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
Returns the fraction of transmitted power to each physical grating orders for a given simulation. Results are normalized such that the sum of all the orders is equal to 1. To convert these values into fractions of the source power, multiply by the transmittance of the monitor.

3D simulations: Data is returned in a $N \times M \times P$ matrix where $N$, $M$ are the number of grating orders, and $P$ is the number of frequency points.

2D simulations: Data is returned in a $N \times P$ matrix where $N$ is the number of grating orders, and $P$ is the number of frequency points.

**Syntax**
|Code|Function|
|:----------------------------------:|:----------------------------------:|
|`G=grating(myname,K,f_ind,index);`|Returns the strength of all physical grating orders from FDFP monitor named "myname".|

The meanings of the parameters in the above tabulation are illustrated as following:
|name|type|default|description|
|:----:|:----:|:----:|:----:|
|mname|string|-|The name of the FDFP monitor|
|K|vector|[0,0,0]|The Bloch vector of the injected source|
|f_ind|vector|The index of the frequency point with the highest number of grating orders|The index of the desired frequency point. This can be a single number or a vector.|
|index|number|The background index|The index of the material to use for the projection|

The following table summarizes how to interpret the coordinate vector properties for various monitor orientations.
|Monitor orientation|Monitor surface normal|first dimension|2nd dimension|
|:----:|:----:|:----:|:----:|
|XY plane|Z|x axis|y axis|
|XZ plane|Y|x axis|z axis|
|YZ plane|X|y axis|z axis|

**Example**
```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[n,m] = gratingorder(mname,K,f_index);# grating order numbers
[~,u1,u2] = gratingu(mname,K,f_index);# grating unit vectors
G = grating(mname,K,f_index);         # power to each order (fraction of transmitted power)
T = real(getdata(mname,"T","T"));     # total power transmitted through monitor (fraction of source power)

figure;
image(n,m,G');
xlabel("n");
ylabel("m");
title("Grating order strength");

figure;
image(n,m,(G.*T(f_index))');
xlabel("n");
ylabel("m");
title("Grating strength normalized to source power");
```

Result:

![grating_result](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result.png)
![grating_result_normalized_to_source_power](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result_normalized_to_source_power.png)

**See also**
[`gratingvector`](gratingvector.md), [`gratingpolar`](gratingpolar.md), [`gratingorder`](gratingorder.md), [`gratingu`](gratingu.md), [`gratingperiod`](gratingperiod.md), [`gratingordercount`](gratingordercount.md)
