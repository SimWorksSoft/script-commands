---
title: addphotoniccrystal
description: 介绍对象设置中 `addphotoniccrystal` 命令的用途、语法和示例。
keywords: addphotoniccrystal,Setting Objects,对象设置
businessId: Script-Commands_addphotoniccrystal
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addphotoniccrystal

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
向仿真环境中添加一个光子晶体结构。

**语法**

|代码|功能|
|:---|:---|
|`addphotoniccrystal;`|向仿真环境中添加一个光子晶体结构。|
|`addphotoniccrystal(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的光子晶体结构。|

**示例**
本示例演示如何创建具有指定属性的光子晶体结构。

```msf
# switch view plane to ZX plane
switchtoZXview; 

addphotoniccrystal(0, 0, 0);
set('element type', 'ellipse');
set('a', 4e-6); # set lattice constants, unit: m
set('c', 4e-6); 
set('cells x', 4);
set('cells y', 1);
set('cells z', 4);

```

**另见**
[`addstructuregroup`](addstructuregroup-zh.md)
