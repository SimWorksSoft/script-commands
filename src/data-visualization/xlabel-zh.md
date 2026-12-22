---
title: xlabel
description: 介绍数据可视化中 `xlabel` 命令的用途、语法和示例。
keywords: xlabel,Data Visualization,数据可视化
businessId: Script-Commands_xlabel
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# xlabel

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 x 轴的标签。

**语法**
|代码|功能|
|:---|:---|
|`xlabel('x_label');`|将当前图形的 x 轴标签设置为 *'x_label'*。|
|`xlabel(fig_id, 'x_label');`|将由 *fig_id* 指定的图形的 x 轴标签设置为 *'x_label'*。|

**示例**
绘制正弦函数并将 x 轴标签设置为 `'x'`。
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r');
xlabel('x');

```
结果：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlabel_example.png)

**另见**
[`ylabel`](ylabel-zh.md), [`title`](title-zh.md), [`figure`](figure-zh.md), [`plot`](plot-zh.md)
