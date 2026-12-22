---
title: addarcwaveguide
description: 介绍对象设置中 `addarcwaveguide` 命令的用途、语法和示例。
keywords: addarcwaveguide,Setting Objects,对象设置
businessId: Script-Commands_addarcwaveguide
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addarcwaveguide

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个弯曲波导。
例如，如果当前视图平面是 ZX 平面，`addarcwaveguide` 函数将在 ZX 平面中构建一个部分圆环，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addarcwaveguide;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个弯曲波导。|
|`addarcwaveguide(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的弯曲波导。|

**另见**
[`addlinearwaveguide`](addlinearwaveguide-zh.md)
