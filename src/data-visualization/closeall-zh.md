---
title: closeall
description: 介绍数据可视化中 `closeall` 命令的用途、语法和示例。
keywords: closeall,Data Visualization,数据可视化
businessId: Script-Commands_closeall
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# closeall

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
关闭所有图形窗口。

**语法**
|代码| 功能 |
|:---|:---|
|`closeall;`|关闭所有图形窗口。|

**示例**
```msf
figure;
plot(rand(1,3));
 
figure;
plot(rand(1,3));
 
closeall; # close all the figure windows
```

**另见**
[`close`](close-zh.md)
