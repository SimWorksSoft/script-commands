---
title: addpyramid
description: 介绍对象设置中 `addpyramid` 命令的用途、语法和示例。
keywords: addpyramid,Setting Objects,对象设置
businessId: Script-Commands_addpyramid
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpyramid

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个棱台（pyramid）结构。
例如，如果当前视图平面为 ZX 平面，`addpyramid` 函数将构建一个底面垂直于 Y 轴的棱台。

**语法**
|代码|功能|
|:---|:---|
|`addpyramid;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个棱台结构。|
|`addpyramid(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的棱台结构。|

**示例**
切换到 ZX 视图。创建一个棱台，然后设置其顶面尺寸、底面尺寸和高度（y span）。

```msf
addpyramid;

# set top and bottom dimension
set('name', 'new_pyramid');
set('top z span', 1e-6);    # unit: m
set('top x span', 1.2e-6);
set('bottom z span', 2e-6);
set('bottom x span', 2.4e-6);

# set height
set('y span', 2.7e-6);

```

**另见**
[`set`](set-zh.md), [`addcone`](addcone-zh.md)
