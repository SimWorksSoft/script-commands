---
title: xlabel
description: Sets the label for x axis.
keywords: xlabel,Data Visualization,数据可视化
businessId: Script-Commands_xlabel
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# xlabel

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the label for x axis.

**Syntax**
|Code|Function|
|:---|:---|
|`xlabel('x_label');`|Sets the x axis label of current figure as *'x_label'* . |
|`xlabel(fig_id, 'x_label');`|Sets the x axis label of figure designated by *fig_id* as *'x_label'* . |

**Example**
Plots a sine function and sets the x axis label as 'x'.
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r');
xlabel('x');

```
Result :
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlabel_example.png)

**See also**
[`ylabel`](ylabel.md), [`title`](title.md), [`figure`](figure.md), [`plot`](plot.md)
