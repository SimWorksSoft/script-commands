---
title: getmaterialmodel
description: Gets index or permittivity data of designated material at specified wavelength (unit - m).
keywords: getmaterialmodel,Setting Objects,对象设置
businessId: Script-Commands_getmaterialmodel
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getmaterialmodel

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets index or permittivity data of designated material at specified wavelength (unit: m).

**Syntax**
|Code|Function|
|:---|:---|
|`getmaterialmodel('material_name', lambda, d_type);`|Gets index or permittivity data of designated material named *'material_name'* at specified wavelength (unit: m) *lambda* . If d_type is 0, returns the real part and imaginary part of permittivity. If d_type is 1, returns the real part and imaginary part of index.|

>__Note:__
>
>If the input parameter *lambda* is a number or row vector, returns a 2 * N matrix whose first and second row are the real and imaginary part of permittivity(d_type = 0) or index(d_type = 1), respectively. N is the length of *lambda*.
>
>If the input parameter *lambda* is a column vector, returns a N * 2 matrix whose first and second column are the real and imaginary part of permittivity(d_type = 0) or index(d_type = 1), respectively. N is the length of *lambda*.

**Example**
```msf
getmaterialmodel('Ag (Silver) - CRC', 1.24e-6, 1) # lambda: 1.24 um

```

Result :
```msf
val =
   0.280000206
    9.03000412
```
**See also**
[`getmaterial`](getmaterial.md)
