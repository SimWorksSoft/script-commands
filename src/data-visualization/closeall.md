---
title: closeall
description: Closes all the figure windows.
keywords: closeall,Data Visualization,数据可视化
businessId: Script-Commands_closeall
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# closeall

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Closes all  the figure windows.

**Syntax**
|Code| Function |
|:---|:---|
|`closeall;`|Closes all  the figure windows.|

**Example**
```msf
figure;
plot(rand(1,3));
 
figure;
plot(rand(1,3));
 
closeall; # close all the figure windows
```

 **See also**
 [`close`](close.md)
