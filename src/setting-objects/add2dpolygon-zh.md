---
title: add2dpolygon
description: 介绍对象设置中 `add2dpolygon` 命令的用途、语法和示例。
keywords: add2dpolygon,Setting Objects,对象设置
businessId: Script-Commands_add2dpolygon
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# add2dpolygon

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个二维多边形。
例如，如果复合视图窗口中的当前视图平面是 ZX 平面，`add2dpolygon` 函数将添加一个平行于 ZX 平面的二维多边形。

**语法**
|代码|功能|
|:---|:---|
|`add2dpolygon;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个二维多边形。|
|`add2dpolygon(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的二维多边形。|

**另见**
[`addpoly`](addpoly-zh.md)
