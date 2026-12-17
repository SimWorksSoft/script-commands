---
title: cart2sph
description: Converts the Cartesian coordinate system to the spherical coordinate system.
keywords: cart2sph,Basic Maths,基础数学
businessId: Script-Commands_cart2sph
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cart2sph

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts the Cartesian coordinate system to the spherical coordinate system.

**Syntax**
|Code|Function|
|:---|:---|
|`[r, elevation, azimuth] = cart2sph(x, y, z);`|Converts the Cartesian coordinate *(x, y, z)* to the spherical coordinate *(r, elevation, azimuth)* . The inputs *x, y, z* can be numbers or vectors. When *x, y, z* are vectors, this function will convert *(x(i), y(i), z(i))* to spherical coordinate.|
|`[r, elevation, azimuth] = cart2sph(x, y, z, val);`|Converts the Cartesian coordinate *(x, y, z)* to the spherical coordinate *(r, elevation, azimuth)*. The inputs *x, y, z* can be numbers or vectors. *val* controls the direction of the conversion.|

**See also**
[`cart2cyl`](cart2cyl.md)
