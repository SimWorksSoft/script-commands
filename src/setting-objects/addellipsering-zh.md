---
title: addellipsering
description: 介绍对象设置中 `addellipsering` 命令的用途、语法和示例。
keywords: addellipsering,Setting Objects,对象设置
businessId: Script-Commands_addellipsering
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addellipsering

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个椭圆环结构。
例如，如果当前视图平面是 ZX 平面，`addellipsering` 函数将在 ZX 平面中构建一个椭圆环，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addellipsering;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个椭圆环结构。|
|`addellipsering(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的椭圆环结构。|

**示例**
创建一个椭圆环，然后设置其半径（m）、半径 2（m）和宽度（m）。

```msf
addellipsering;
set('radius', 2e-6);    # unit: m
set('radius 2', 1e-6);
set('width', 8e-7);
```

**另见**
[`set`](set-zh.md), [`addcirclering`](addcirclering-zh.md)
