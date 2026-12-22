---
title: addequation
description: 介绍对象设置中 `addequation` 命令的用途、语法和示例。
keywords: addequation,Setting Objects,对象设置
businessId: Script-Commands_addequation
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addequation

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
向仿真环境中添加一个由特定方程定义的结构。

**语法**
|代码|功能|
|:---|:---|
|`addequation;`|向仿真环境中添加一个由特定方程定义的结构。|
|`addequation(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）且由特定方程定义的结构。|

**另见**
[`addrect`](addrect-zh.md)
