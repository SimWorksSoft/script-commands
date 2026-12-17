---
title: xlim
description: Sets x-axis limits, supports figure of plot and image.
keywords: xlim,Data Visualization,数据可视化
businessId: Script-Commands_xlim
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# xlim

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
plot(x, y);
xlim([0, 11]);

```
Result:
![xlim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlim_example_sine_plot.png)

**See also**
[`ylim`](ylim.md)
