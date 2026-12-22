---
title: addlinearwaveguide
description: 介绍对象设置中 `addlinearwaveguide` 命令的用途、语法和示例。
keywords: addlinearwaveguide,Setting Objects,对象设置
businessId: Script-Commands_addlinearwaveguide
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addlinearwaveguide

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个直波导。

**语法**
|代码|功能|
|:---|:---|
|`addlinearwaveguide;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个直波导。|
|`addlinearwaveguide(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的直波导。|

**另见**
[`addarcwaveguide`](addarcwaveguide-zh.md)
