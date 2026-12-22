---
title: holdoff
description: 介绍数据可视化中 `holdoff` 命令的用途、语法和示例。
keywords: holdoff,Data Visualization,数据可视化
businessId: Script-Commands_holdoff
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# holdoff

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
清除当前图形中的绘图并重置图形属性，使新绘图能够单独显示在当前图形中。

**语法**
|代码| 功能 |
|:---|:---|
|`holdoff;`|关闭坐标轴的保持状态。在绘制新图形时清除当前图形中的已有绘图并重置图形属性，使新绘图单独显示在当前图形中。|

**另见**
[`holdon`](holdon-zh.md)
