---
title: addcone
description: 介绍对象设置中 `addcone` 命令的用途、语法和示例。
keywords: addcone,Setting Objects,对象设置
businessId: Script-Commands_addcone
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addcone

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个圆锥结构。
例如，如果当前视图平面是 ZX 平面，`addcone` 函数将构建一个底面垂直于 Y 轴的圆锥。

**语法**
|代码|功能|
|:---|:---|
|`addcone;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个圆锥结构。|
|`addcone(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的圆锥结构。|

**示例**
切换到 ZX 视图。创建一个圆锥，然后设置其顶面尺寸、底面尺寸和高度。
```msf
addcone;

# set top and bottom dimension
set('name', 'new_cone');
set('top make ellipse', 1);
set('top radius', 1e-6);       # unit: m
set('top radius 2', 2e-6);
set('bottom make ellipse', 1);
set('bottom radius', 2e-6);
set('bottom radius 2', 4e-6);

# set height
set('y span', 2.7e-6);
```

**另见**
[`set`](set-zh.md), [`addpyramid`](addpyramid-zh.md)
