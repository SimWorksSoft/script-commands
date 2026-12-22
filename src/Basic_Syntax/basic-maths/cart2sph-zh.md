---
title: cart2sph
description: 介绍基础数学中 `cart2sph` 命令的用途、语法和示例。
keywords: cart2sph,Basic Maths,基础数学
businessId: Script-Commands_cart2sph
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cart2sph

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将笛卡尔坐标系转换为球坐标系。

**语法**
|代码|功能|
|:---|:---|
|`[r, elevation, azimuth] = cart2sph(x, y, z);`|将笛卡尔坐标 *(x, y, z)* 转换为球坐标 *(r, elevation, azimuth)*。输入 *x, y, z* 可以是数值或向量。当 *x, y, z* 为向量时，该函数会将 *(x(i), y(i), z(i))* 转换为球坐标。|
|`[r, elevation, azimuth] = cart2sph(x, y, z, val);`|将笛卡尔坐标 *(x, y, z)* 转换为球坐标 *(r, elevation, azimuth)*。输入 *x, y, z* 可以是数值或向量。*val* 用于控制转换方向。|

**另见**
[`cart2cyl`](cart2cyl-zh.md)
