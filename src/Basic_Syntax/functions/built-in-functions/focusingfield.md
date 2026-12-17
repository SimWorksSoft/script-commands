---
title: focusingfield
description: Returns the focusing field including $E(E_{x}, E_{y}, E_{z})$, $H(H_{x}, H_{y}, H_{z})$ in the form of struct.
keywords: focusingfield,Functions,函数
businessId: Script-Commands_focusingfield
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# focusingfield

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**	
Returns the focusing field including $E(E_{x}, E_{y}, E_{z})$, $H(H_{x}, H_{y}, H_{z})$ in the form of struct.

**Syntax**
|Code|Function|
|:---|:---|
|`[E, H] = focusingfield(lambda, NA, k_num, index, distance);`|Returns the focusing field according to the input parameters.|
|`[E, H] = focusingfield(lambda, NA, k_num, index);`|Returns the focusing field according to the input parameters. In this case, *distance* is 0.|
|`[E, H] = focusingfield(lambda, NA, k_num);`|Returns the focusing field according to the input parameters. In this case, *distance* and *index* are 0 and 1 respectively.|
|`[E, H] = focusingfield(lambda, NA);`|Returns the focusing field according to the input parameters. In this case, *distance*, *index*, *k_num* are 0, 1 and 200 respectively.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|lambda|number|--|wavelength(unit: m)|
|NA|number|--|numerical aperture(unit: m)|
|k_num|number|200|the number of samples in k space|
|index|number|1|refractive index|
|distance|number|0|distance(unit: m)|

**Example**

```msf
[E, H] = focusingfield(1e-6, 2, 300, 1, 1);

E_mag = sqrt(abs(E.Ex).^2 + abs(E.Ey).^2 + abs(E.Ez).^2);

figure;
image(E_mag);
title('E magnitude');

```

Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/focusingfield_example.png)

**See also**
[`peaks`](peaks.md)
