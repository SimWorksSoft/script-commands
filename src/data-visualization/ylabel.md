---
title: ylabel
description: Sets the label for y axis.
keywords: ylabel,Data Visualization,数据可视化
businessId: Script-Commands_ylabel
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylabel

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the label for y axis.

**Syntax**
|Code|Function|
|:---|:---|
|`ylabel('y_label');`|Sets the y axis label of current figure as *'y_label'*. |
|`ylabel(fig_id, 'y_label');`|Sets the y axis label of figure designated by *fig_id* as *'y_label'*. |

**Example**
Plots a sine function and sets the y axis label as 'y'.
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r');
ylabel('y');

```
Result :
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylabel_example.png)

**See also**
[`ylabel`](ylabel.md), [`title`](title.md), [`figure`](figure.md), [`plot`](plot.md)
