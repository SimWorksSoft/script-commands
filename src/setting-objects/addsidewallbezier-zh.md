---
title: addsidewallbezier
description: 介绍对象设置中 `addsidewallbezier` 命令的用途、语法和示例。
keywords: addsidewallbezier,Setting Objects,对象设置
businessId: Script-Commands_addsidewallbezier
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsidewallbezier

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
根据复合视图窗口中的当前视图平面，向仿真环境中添加一个侧壁由特定贝塞尔曲线（Bezier）弯曲形成的弯曲波导结构。

**语法**
|代码|功能|
|:---|:---|
|`addsidewallbezier;`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个侧壁由特定贝塞尔曲线弯曲形成的弯曲波导结构。|
|`addsidewallbezier(x_pos, y_pos, z_pos);`|根据复合视图窗口中的当前视图平面，向仿真环境中添加一个侧壁由特定贝塞尔曲线弯曲形成的弯曲波导结构，并指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）。|

**另见**
[`addsidewallarc`](addsidewallarc-zh.md)
