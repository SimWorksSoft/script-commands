---
title: plotyy
description: Creates 2D line plots with two y-axes.
keywords: plotyy,Data Visualization,数据可视化
businessId: Script-Commands_plotyy
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# plotyy

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates 2D line plots with two y-axes.

**Syntax**
|Code|Function|
|:---|:---|
|`plotyy(x1, y1, x2, y2);`|Plots y1 versus x1 with y-axis labeling on the left and plots y2 versus x2 with y-axis labeling on the right. |
|`plotyy(x1, y1, x2, y2, 'line_type_1', 'line_type_2');`|Plots y1 versus x1 with y-axis labeling on the left and plots y2 versus x2 with y-axis labeling on the right with designated line type. |

**Example**

```msf
x=linspace(pi, 3*pi);
y1 = sin(x);
y2 = log(x);

figure;
plotyy(x, y1, x, y2, '*r', 'ob');
xlabel('x');
ylabel('y1');
ylabel2('y2');
```

Result:
![plotyy_example_label_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plotyy_example_label_y1_y2.png)
 **See also**
 [`plot`](plot.md)
