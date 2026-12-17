---
title: ylabel
description: 介绍数据可视化中 `ylabel` 命令的用途、语法和示例。
keywords: ylabel,Data Visualization,数据可视化
businessId: Script-Commands_ylabel
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylabel

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`ylabel`](ylabel-zh.md), [`title`](title-zh.md), [`figure`](figure-zh.md), [`plot`](plot-zh.md)
