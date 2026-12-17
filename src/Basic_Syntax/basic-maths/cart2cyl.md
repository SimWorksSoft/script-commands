---
title: cart2cyl
description: Converts the Cartesian coordinate system to the cylindrical or polar coordinate system.
keywords: cart2cyl,Basic Maths,基础数学
businessId: Script-Commands_cart2cyl
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cart2cyl

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts the Cartesian coordinate system to the cylindrical or polar coordinate system.

**Syntax**
|Code|Function|
|:---|:---|
|`[rho, theta] = cart2cyl(x, y);`|Converts the Cartesian coordinate *(x, y)* to the polar coordinate *(rho, theta)* . The inputs *x, y* can be numbers or vectors. When *x, y* are vectors, this function will convert *(x(i), y(i))* to polar coordinate.|
|`[rho, theta] = cart2cyl(x, y, val);`|Converts the Cartesian coordinate *(x, y)* to the polar coordinate *(rho, theta)*. *val* controls the direction of the conversion.|
|`[rho, theta, z] = cart2cyl(x, y, z);`|Converts the Cartesian coordinate *(x, y, z)* to the cylindrical coordinate *(rho, theta, z)*. The inputs *x, y, z* can be numbers or vectors. When *x, y, z* are vectors, this function will convert *(x(i), y(i), z(i))* to cylindrical coordinate.|
|`[rho, theta, z] = cart2cyl(x, y, z, val);`|Converts the Cartesian coordinate *(x, y, z)* to the cylindrical coordinate *(rho, theta, z)*. *val* controls the direction of the conversion.|

**See also**
[`cart2sph`](cart2sph.md)
