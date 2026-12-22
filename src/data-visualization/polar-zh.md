---
title: polar
description: 介绍数据可视化中 `polar` 命令的用途、语法和示例。
keywords: polar,Data Visualization,数据可视化
businessId: Script-Commands_polar
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# polar

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
在极坐标系中绘制图形。

**语法**
|代码|功能|
|:---|:---|
|`polar(theta, r);`|在极坐标系中绘制 *r* 关于 *theta* 的图形。|
|`polar(theta, r, 'line_type');`|在极坐标系中使用由 *'line_type'* 指定的线型、标记和颜色绘制 *r* 关于 *theta* 的图形。|

**示例**

```msf
theta = linspace(0, 2*pi, 1000);
r = sin(2*theta).*cos(2*theta);

figure;
polar(theta, r, 'b');

```
结果：
![polar_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/polar_example.png)

**另见**
[`rlim`](rlim-zh.md)
