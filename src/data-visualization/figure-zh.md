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
**Description**
Creates a new figure window.

**Syntax**
|Code|Function|
|:---|:---|
|`figure;`|Creates a new figure window using default property values. The resulting figure is the current figure. |
|`figure(id);`|Make the figure window whose id number is *id* as the current figure window and display it on the top of all other figures. If the designated figure window doesn't exist, then create a new window with the specified id number. |

**See also**
[`plot`](plot-zh.md)
