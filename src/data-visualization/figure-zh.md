---
title: figure
description: 介绍数据可视化中 `figure` 命令的用途、语法和示例。
keywords: figure,Data Visualization,数据可视化
businessId: Script-Commands_figure
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# figure

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
创建一个新的图形窗口。

**语法**
|代码|功能|
|:---|:---|
|`figure;`|使用默认属性值创建一个新的图形窗口。新创建的图形窗口将成为当前图形窗口。|
|`figure(id);`|将编号为 *id* 的图形窗口设为当前图形窗口，并将其置顶显示在所有其他图形窗口之上。如果指定的图形窗口不存在，则创建一个具有该编号的新窗口。|

**另见**
[`plot`](plot-zh.md)
