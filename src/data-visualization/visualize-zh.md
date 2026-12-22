---
title: visualize
description: 介绍数据可视化中 `visualize` 命令的用途、语法和示例。
keywords: visualize,Data Visualization,数据可视化
businessId: Script-Commands_visualize
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# visualize

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将数据发送到可视化器（visualizer）。

**语法**
|代码|功能|
|:---|:---|
|`visualize(E)`|在可视化器中绘制数据集 E。|
|`visualize(E,H)`|将数据集 E 和 H 发送到可视化器。|

**另见**
[`add2visualizer`](add2visualizer-zh.md)
