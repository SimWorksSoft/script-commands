---
title: pchip
description: 介绍高等数学中 `pchip` 命令的用途、语法和示例。
keywords: pchip,Advanced Maths,高等数学
businessId: Script-Commands_pchip
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# pchip

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
使用分段三次 Hermite 插值多项式（PCHIP）计算一维三次插值。

**语法**
|代码|功能|
|:---|:---|
|`pchip(D, x, x1);`|使用 PCHIP 方法，根据原始数据 D 和原始坐标 *x*，计算新坐标 *x1* 处的一维三次插值。|

**示例**
```msf
x_old = -3:3; 
data_old = [-1 -1 -1 0 1 1 1]; 

x_new = -3:0.01:3;
data_new = pchip(data_old, x_old, x_new);

figure();
plot(x_old, data_old, "o");
holdon;
plot(x_new, data_new);
legend("data_old","data_new");
title("Piecewise Cubic Hermite Interpolating Polynomial");
```
结果：
![PCHIP](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/pchip_example.png)

**另见**
[`interp`](interp-zh.md)
