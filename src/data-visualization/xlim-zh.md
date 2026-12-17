---
title: xlim
description: 介绍数据可视化中 `xlim` 命令的用途、语法和示例。
keywords: xlim,Data Visualization,数据可视化
businessId: Script-Commands_xlim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# xlim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Sets x-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Description|
|:---|:---|
|`xlim(x_lim);`| Sets the x-axis limits  for the current figure with the specified number. The parameter *x_lim* must be a two-element vector of the form [x_min, x_max],  where x_max is a numeric value greater than x_min. | 
|`xlim(fig_id, x_lim);`|Sets the x-axis limits  for figure specified by *fig_id* with the specified number. | 

**Example**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x,y);
xlim([0, 11]);

```
Result:
![xlim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlim_example_sine_plot.png)

**See also**
[`ylim`](ylim-zh.md)
