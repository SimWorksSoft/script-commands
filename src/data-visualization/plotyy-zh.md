---
title: plotyy
description: 介绍数据可视化中 `plotyy` 命令的用途、语法和示例。
keywords: plotyy,Data Visualization,数据可视化
businessId: Script-Commands_plotyy
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# plotyy

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
创建带有两个 y 轴的二维折线图。

**语法**
|代码|功能|
|:---|:---|
|`plotyy(x1, y1, x2, y2);`|绘制 y1 关于 x1 的曲线（y 轴刻度在左侧），以及 y2 关于 x2 的曲线（y 轴刻度在右侧）。|
|`plotyy(x1, y1, x2, y2, 'line_type_1', 'line_type_2');`|使用指定的线型，绘制 y1 关于 x1 的曲线（y 轴刻度在左侧）以及 y2 关于 x2 的曲线（y 轴刻度在右侧）。|

**示例**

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

结果：
![plotyy_example_label_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plotyy_example_label_y1_y2.png)

**另见**
[`plot`](plot-zh.md)
