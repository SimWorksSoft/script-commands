---
title: xlim
description: 介绍数据可视化中 `xlim` 命令的用途、语法和示例。
keywords: xlim,Data Visualization,数据可视化
businessId: Script-Commands_xlim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# xlim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 x 轴范围，支持 `plot` 和 `image` 绘制的图形。

**语法**
|代码| 描述|
|:---|:---|
|`xlim(x_lim);`|使用指定数值为当前图形设置 x 轴范围。参数 *x_lim* 必须为形如 `[x_min, x_max]` 的二元素向量，其中 `x_max` 为大于 `x_min` 的数值。| 
|`xlim(fig_id, x_lim);`|使用指定数值为由 *fig_id* 指定的图形设置 x 轴范围。| 

**示例**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x, y);
xlim([0, 11]);

```
结果：
![xlim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/xlim_example_sine_plot.png)

**另见**
[`ylim`](ylim-zh.md)
