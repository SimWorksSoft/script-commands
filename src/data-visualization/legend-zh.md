---
title: legend
description: 介绍数据可视化中 `legend` 命令的用途、语法和示例。
keywords: legend,Data Visualization,数据可视化
businessId: Script-Commands_legend
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# legend

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
为折线图添加图例。

**语法**
|代码| 描述|
|:---|:---|
|`legend('legend1', 'legend2', ...,  'legendn' ); ` |为每条曲线设置图例标签，每个参数均为字符串。|
|`legend(legend_array);`|使用元胞数组或字符矩阵设置图例。|

**示例**
绘制三个不同的函数并为其添加图例。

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
结果：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_three_function.png)

使用元胞数组设置图例。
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
结果：
![legend_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/legend_example_using_cell.png)

**另见**
[`xlabel`](xlabel-zh.md), [`ylabel`](ylabel-zh.md)
