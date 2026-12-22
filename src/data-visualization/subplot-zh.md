---
title: subplot
description: 介绍数据可视化中 `subplot` 命令的用途、语法和示例。
keywords: subplot,Data Visualization,数据可视化
businessId: Script-Commands_subplot
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# subplot

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将单个图形窗口划分为多个子区域，并指定绘制图形的目标区域。

**语法**
|代码|功能|
|:---|:---|
|`subplot(m, n, index);`|将当前图形窗口划分为 m × n 的子图网格，然后通过输入参数 *index* 指定用于绘图的区域。子图区域的索引从第一行第一列开始（索引为 1），并向右递增。第一行第一列子图区域的索引为 1，第一行第二列子图区域的索引为 2，依此类推。|

**示例**

本示例旨在同一个图形窗口中显示四个不同的函数。对于每个函数，先使用 `subplot` 函数指定绘制区域，然后再绘制该函数。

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
结果：

![subplot_example_202503171.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/subplot_example_202503171.png)

**另见**
[`figure`](figure-zh.md), [`plot`](plot-zh.md), [`image`](image-zh.md)
