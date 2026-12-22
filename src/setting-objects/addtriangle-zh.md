---
title: addtriangle
description: 介绍对象设置中 `addtriangle` 命令的用途、语法和示例。
keywords: addtriangle,Setting Objects,对象设置
businessId: Script-Commands_addtriangle
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addtriangle

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个三角形结构（可视为具有 3 个顶点的三角形多边形）。
例如，如果当前视图平面为 ZX 平面，`addtriangle` 函数将使用一组包含三个 z、x 坐标（称为顶点）的点在 ZX 平面内构建一个三角形，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addtriangle;`|向仿真环境中添加一个三角形结构。|
|`addtriangle(x_pos, y_pos, z_pos);`|向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos* 和 *z_pos*（单位：m）的三角形结构。|

**示例**
切换到 ZX 视图，然后运行以下脚本，创建一个顶点由矩阵 "trg" 决定的三角形。

```msf
trg = [1, 0; 2, 2; 4, 0] * 1e-6;  # to store the coordinates of three corners of triangle, unit: m

addtriangle;
set("name", "new_triangle"); 
set("vertices", trg);
set("y span", 6e-6);    # unit: m
```

**另见**
[`set`](set-zh.md), [`addpoly`](addpoly-zh.md)
