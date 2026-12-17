---
title: subplot
description: Divides a single figure into multiple subareas and specifies the area where the graph will be drawn.
keywords: subplot,Data Visualization,数据可视化
businessId: Script-Commands_subplot
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# subplot

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Divides a single figure into multiple subareas and specifies the area where the graph will be drawn.

**Syntax**
|Code|Function|
|:---|:---|
|`subplot(m, n, index);`|Divides the current figure into an m * n grid of subplot areas, and then specifies the area to be used for drawing by the input parameter *index* . The index of subplot area starts at 1 in the first column of the first row and increases to the right. The index of the subplot area in the first column of the first row is 1, the index of the subplot area in the second column of the first row is 2, and so on. |

**Example**

This example aims to display four different functions in the same figure. For each function, the subplot function is used to designate the area where the function is to be plotted, after which the function is drawn.

```msf
x = linspace(-pi, pi, 1000);

figure;
subplot(2, 2, 1);
plot(x, sin(x));
xlabel('x');
ylabel('y');
title('y = sin(x)');

subplot(2, 2, 2);
plot(x, cos(x));
xlabel('x');
ylabel('y');
title('y = cos(x)');

subplot(2, 2, 3);
plot(x, atan(x));
xlabel('x');
ylabel('y');
title('y = arctan(x)');

subplot(2, 2, 4);
plot(x, exp(x));
xlabel('x');
ylabel('y');
title('y = exp(x)');

```
Result:

![subplot_example_202503171.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/subplot_example_202503171.png)

**See also**
[`figure`](figure.md), [`plot`](plot.md), [`image`](image.md)
