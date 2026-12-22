---
title: cart2cyl
description: 介绍基础数学中 `cart2cyl` 命令的用途、语法和示例。
keywords: cart2cyl,Basic Maths,基础数学
businessId: Script-Commands_cart2cyl
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cart2cyl

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将笛卡尔坐标系转换为柱坐标系或极坐标系。

**语法**
|代码|功能|
|:---|:---|
|`[rho, theta] = cart2cyl(x, y);`|将笛卡尔坐标 *(x, y)* 转换为极坐标 *(rho, theta)*。输入 *x, y* 可以是数值或向量。当 *x, y* 为向量时，该函数会将 *(x(i), y(i))* 转换为极坐标。|
|`[rho, theta] = cart2cyl(x, y, val);`|将笛卡尔坐标 *(x, y)* 转换为极坐标 *(rho, theta)*。*val* 用于控制转换方向。|
|`[rho, theta, z] = cart2cyl(x, y, z);`|将笛卡尔坐标 *(x, y, z)* 转换为柱坐标 *(rho, theta, z)*。输入 *x, y, z* 可以是数值或向量。当 *x, y, z* 为向量时，该函数会将 *(x(i), y(i), z(i))* 转换为柱坐标。|
|`[rho, theta, z] = cart2cyl(x, y, z, val);`|将笛卡尔坐标 *(x, y, z)* 转换为柱坐标 *(rho, theta, z)*。*val* 用于控制转换方向。|

**另见**
[`cart2sph`](cart2sph-zh.md)
