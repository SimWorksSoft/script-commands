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
**Description**
Plots graph in polar coordinates.

**Syntax**
|Code|Function|
|:---|:---|
|`polar(theta, r);`|Plots *r* versus *theta* in polar coordinates.|
|`polar(theta, r, 'line_type');`|Plots *r* versus *theta*  with specified line style, marker and color designated by *'line_type'* in polar coordinates.|

**Example**

```msf
theta = linspace(0, 2*pi, 1000);
r = sin(2*theta).*cos(2*theta);

figure;
polar(theta,r, 'b');

```
Result:
![polar_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/polar_example.png)

**See also**
[`rlim`](rlim-zh.md)
