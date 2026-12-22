---
title: addsidewalllinear
description: 介绍对象设置中 `addsidewalllinear` 命令的用途、语法和示例。
keywords: addsidewalllinear,Setting Objects,对象设置
businessId: Script-Commands_addsidewalllinear
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsidewalllinear

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有两个特定倾角侧壁的线性结构。
例如，如果当前视图平面为 ZX 平面，`addsidewalllinear` 函数将构建一个顶面和底面均平行于 ZX 平面的锥形（taper）结构。

**语法**
|代码|功能|
|:---|:---|
|`addsidewalllinear;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有两个倾斜侧壁的线性结构。|
|`addsidewalllinear(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个具有两个倾斜侧壁的线性结构，并指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）。|

**另见**
[`addlinearwaveguide`](addlinearwaveguide-zh.md), [`addlineartaper`](addlineartaper-zh.md)
