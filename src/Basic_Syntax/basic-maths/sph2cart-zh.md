---
title: sph2cart
description: 介绍基础数学中 `sph2cart` 命令的用途、语法和示例。
keywords: sph2cart,Basic Maths,基础数学
businessId: Script-Commands_sph2cart
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sph2cart

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将球坐标系转换为笛卡尔坐标系。

**语法**
|代码|功能|
|:---|:---|
|`[x, y, z] = sph2cart(r, elevation, azimuth);`|将球坐标 *(r, elevation, azimuth)* 转换为笛卡尔坐标 *(x, y, z)*。输入 *r, elevation, azimuth* 可以是数字或向量。当 *r, elevation, azimuth* 为向量时，该函数将把 *(r(i), elevation(i), azimuth(i))* 转换为笛卡尔坐标。|

**另见**
[`cart2sph`](cart2sph-zh.md)
