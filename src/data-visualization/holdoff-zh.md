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
**Description**
Clears the plot in the current figure and reset the figure properties so that the new plot can be shown in the current figure alone.

**Syntax**
|Code| Function |
|:---|:---|
|`holdoff;`|Set the axes hold state off. Clears the existing plot in the current figure and resets the figure properties when drawing the new plot so that the new plot can be shown in the current figure alone.|

**See also**
[`holdon`](holdon-zh.md)
