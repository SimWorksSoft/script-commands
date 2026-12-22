---
title: addsphere
description: 介绍对象设置中 `addsphere` 命令的用途、语法和示例。
keywords: addsphere,Setting Objects,对象设置
businessId: Script-Commands_addsphere
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsphere

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向仿真环境中添加一个球体（sphere）结构。

**语法**
|代码|功能|
|:---|:---|
|`addsphere;`|向仿真环境中添加一个球体结构。|
|`addsphere(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的球体结构。|

**示例**
示例 1：创建一个球体，然后设置其半径（m）。
```msf
addsphere;
set('radius', 2e-6); # unit: m
```
示例 2：创建一个在 x、y、z 方向上具有不同半径的椭球体。
```msf
addsphere;
set('make ellipse', 1);
set('radius', 1e-6);    # unit: m
set('radius 2', 2e-6);
set('radius 3', 3e-6);
```

**另见**
[`set`](set-zh.md), [`addcircle`](addcircle-zh.md)
