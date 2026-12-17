---
title: sph2cart
description: Converts the spherical coordinate system to the Cartesian coordinate system.
keywords: sph2cart,Basic Maths,基础数学
businessId: Script-Commands_sph2cart
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sph2cart

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts the spherical coordinate system to the Cartesian coordinate system.

**Syntax**
|Code|Function|
|:---|:---|
|`[x, y, z] = sph2cart(r, elevation, azimuth);`|Converts the spherical coordinate *(r, elevation, azimuth)* to the Cartesian coordinate *(x, y, z)*. The inputs *r, elevation, azimuth* can be numbers or vectors. When *r, elevation, azimuth* are vectors, this function will convert *(r(i), elevation(i), azimuth(i))* to Cartesian coordinate.|

**See also**
[`cart2sph`](cart2sph.md)
