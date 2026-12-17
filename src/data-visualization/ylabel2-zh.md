---
title: ylabel2
description: 介绍数据可视化中 `ylabel2` 命令的用途、语法和示例。
keywords: ylabel2,Data Visualization,数据可视化
businessId: Script-Commands_ylabel2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylabel2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Sets label for second y axis.

**Syntax**
|Code|Description|
|:---|:---|
|`ylabel2('y2_label');`|Sets the y2 axis label of current figure as *'y2_label'*. |
|`ylabel2(fig_id, 'y2_label')`|Sets the y2 axis label of figure designated by *fig_id* as *'y2_label'*. |

**Example**

```msf
x=linspace(pi, 3*pi);
y1 = sin(x);
y2 = log(x); # natural logarithm function

figure;
plotyy(x, y1, x, y2, '*r', 'ob');
ylabel('y');  # set y1 axis label
ylabel2('y2'); # set y2 axis label
xlabel('x');

```
Result:
![ylabel2_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylabel2_example.png)

**See also**
[`xlabel`](xlabel-zh.md)
