---
title: addpoly
description: 介绍对象设置中 `addpoly` 命令的用途、语法和示例。
keywords: addpoly,Setting Objects,对象设置
businessId: Script-Commands_addpoly
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpoly

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个多边形结构。
例如，如果当前视图平面是 ZX 平面，`addpoly` 函数将使用一组称为顶点的 z、x 坐标在 ZX 平面中构建一个多边形，并沿 y 方向拉伸。

**语法**
|代码|功能|
|:---|:---|
|`addpoly;`|根据复合视图窗口中的当前视图平面，添加一个多边形结构。|
|`addpoly(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的多边形结构。|

**示例**
切换到 ZX 视图，然后运行以下脚本以创建由矩阵 "vers" 确定顶点的三维多边形。

```msf
vers = [0, 2; 2, 4; 4, 3; 2.5, 1] * 1e-6; # unit: m
addpoly;
set("name", "new_polygon");
set("vertices", vers);
set("y span", 3e-6);
```

**另见**
[`set`](set-zh.md), [`add2dpolygon`](add2dpolygon-zh.md)
