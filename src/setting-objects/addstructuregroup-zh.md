---
title: addstructuregroup
description: 介绍对象设置中 `addstructuregroup` 命令的用途、语法和示例。
keywords: addstructuregroup,Setting Objects,对象设置
businessId: Script-Commands_addstructuregroup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addstructuregroup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向仿真环境中添加一个结构组。

**语法**
|代码|功能|
|:---|:---|
|`addstructuregroup;`|向仿真环境中添加一个结构组。|
|`addstructuregroup(x_pos, y_pos, z_pos);`|向仿真环境中添加一个指定中心位置（同时也是局部坐标系原点）为 *x_pos*、*y_pos*、*z_pos*（单位：m）的结构组。|

**另见**
[`group`](setting-objects-overview-zh.md#group), [`addgroup`](addgroup-zh.md)
