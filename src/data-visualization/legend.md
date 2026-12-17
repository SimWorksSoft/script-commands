---
title: legend
description: Adds a legend to a line plot.
keywords: legend,Data Visualization,数据可视化
businessId: Script-Commands_legend
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# legend

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds a legend to a line plot.

**Syntax**
|Code| Description|
|:---|:---|
|`legend('legend1', 'legend2', ...,  'legendn' ); ` | Sets the legend labels for each line, each parameter is string.|
|`legend(legend_array);`|Sets the legend using a cell array or a character matrix.|

**Example**
Plot three different functions and add legend for them.

```msf
# prepare data
x = linspace(0,2*pi);
y1 = cos(x);
y2 = sin(2*x);
y3 = log(1+x);

# plot 
figure;
plot(x, y1);
holdon;
plot(x, y2);
holdon;
plot(x, y3)
xlabel('x');
ylabel('y');
legend('cos(x)', '1+sin(2x)', 'log(1+x)');
```
Result:
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_three_function.png)

Use cell to set legend.
```msf
# prepare data
x = linspace(0, 2*pi);
y1 = cos(x);
y2 = sin(2*x);
y3 = log(1+x); #log is the natural logarithm function.

# cell to set legend
legend_cell={'cos(x)','1+sin(2x)','log(1+x)'};

# plot 
figure;
plot(x, y1);
holdon;
plot(x, y2);
holdon;
plot(x, y3);
xlabel('x');
ylabel('y');
legend(legend_cell);

```
Result:
![legend_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_using_cell.png)

**See also**
[`xlabel`](xlabel.md), [`ylabel`](ylabel.md)
