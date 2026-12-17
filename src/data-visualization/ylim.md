---
title: ylim
description: Sets y-axis limits, supports figure of plot and image.
keywords: ylim,Data Visualization,数据可视化
businessId: Script-Commands_ylim
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylim

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets y-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Description|
|:---|:---|
|`ylim(y_lim);`| Sets the y-axis limits  for the current figure with the specified number. The parameter *y_lim* must be a two-element vector of the form [y_min, y_max],  where y_max is a numeric value greater than y_min.| 
|`ylim(fig_id, y_lim);`|Sets the y-axis limits  for figure specified by *fig_id* with the specified number. | 

**Example**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x, y);
ylim([-1, 1]);
xlabel('x');
ylabel('y');
```
Result:
![ylim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylim_example_sine_plot.png)

**See also**
[`xlim`](xlim.md)
