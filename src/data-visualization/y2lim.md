---
title: y2lim
description: Sets y2-axis limits, supports figure of plot and image.
keywords: y2lim,Data Visualization,数据可视化
businessId: Script-Commands_y2lim
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# y2lim

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets y2-axis limits, supports figure of `plot` and `image`.

**Syntax**
|Code| Function|
|:---|:---|
|`y2lim(y2_lim);`| Sets the y2-axis limits  for the current figure with the specified number. The parameter *y2_lim* must be a two-element vector of the form [y2_min,y2_max], where y2_max is a numeric value greater than y2_min. |
|`y2lim(fig_id, y2_lim);`| Sets the y2-axis limits for the figure with the specified number. |

**Example**

```msf
x=linspace(0.1, 2*pi, 100);
y1 = sin(x);
y2 = 10 + cos(x);

figure;
plotyy(x, y1, x, y2);
y2lim([8, 12]);
legend('y1', 'y2');
xlabel('x');
ylabel('y1');
ylabel2('y2');
```
Result:
![img/y2lim_example_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/y2lim_example_y1_y2.png)
**See also**
[`ylim`](ylim.md), [`xlim`](xlim.md)
