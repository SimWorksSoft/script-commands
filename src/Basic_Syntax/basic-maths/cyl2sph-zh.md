---
title: cyl2sph
description: 介绍基础数学中 `cyl2sph` 命令的用途、语法和示例。
keywords: cyl2sph,Basic Maths,基础数学
businessId: Script-Commands_cyl2sph
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cyl2sph

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Converts the cylindrical coordinate system to the spherical coordinate system.

**Syntax**
|Code|Function|
|:---|:---|
|`[r, elevation, azimuth] = cyl2sph(rho, theta, z);`|Converts the cylindrical coordinate *(rho, theta, z)* to the spherical coordinate *(r, elevation, azimuth)*.|
|`[r, elevation, azimuth] = cyl2sph(rho, theta, z, val);`|Converts the cylindrical coordinate *(rho, theta, z)* to the spherical coordinate *(r, elevation, azimuth)*. *val* controls the direction of the conversion.|

**See also**
[`cart2cyl`](cart2cyl-zh.md), [`cart2sph`](cart2sph-zh.md)
