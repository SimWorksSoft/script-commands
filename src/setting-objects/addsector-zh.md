---
title: addsector
description: 介绍对象设置中 `addsector` 命令的用途、语法和示例。
keywords: addsector,Setting Objects,对象设置
businessId: Script-Commands_addsector
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsector

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个扇形（sector）结构（可视为圆形结构的一部分）。
例如，如果当前视图平面为 ZX 平面，`addsector` 函数将在 ZX 平面内构建一个扇形，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addsector;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个扇形结构。|
|`addsector(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的扇形结构。|

**示例**
创建一个扇形结构，然后设置其半径、起始角度和张角。
```msf
addsector;
set('radius', 1e-6);   # unit: m
set('start angle', 0); # unit: degree
set('span angle', 90);

```
**另见**
[`set`](set-zh.md), [`addcircle`](addcircle-zh.md)
