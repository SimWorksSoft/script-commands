---
title: ylabel2
description: Sets label for second y axis.
keywords: ylabel2,Data Visualization,数据可视化
businessId: Script-Commands_ylabel2
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylabel2

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets label for second y axis.

**Syntax**
|Code|Description|
|:---|:---|
|`ylabel2('y2_label');`|Sets the y2 axis label of current figure as *'y2_label'*. |
|`ylabel2(fig_id, 'y2_label')`|Sets the y2 axis label of figure designated by *fig_id* as *'y2_label'*. |

**Example**

```msf
x=linspace(pi,3*pi);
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
[`xlabel`](xlabel.md)
