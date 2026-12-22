---
title: addcircle
description: 介绍对象设置中 `addcircle` 命令的用途、语法和示例。
keywords: addcircle,Setting Objects,对象设置
businessId: Script-Commands_addcircle
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addcircle

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个圆形结构。
例如，如果当前视图平面是 ZX 平面，`addcircle` 函数将在 ZX 平面中构建一个圆，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addcircle;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个圆形结构。|
|`addcircle(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的圆形结构。|

**示例**
创建一个圆形结构，然后将其半径设置为 1 um。
```msf
addcircle;
set('radius', 1e-6); # set radius to 1 um

```

**另见**
[`set`](set-zh.md), [`addellipse`](addellipse-zh.md)
