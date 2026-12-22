---
title: ylim
description: 介绍数据可视化中 `ylim` 命令的用途、语法和示例。
keywords: ylim,Data Visualization,数据可视化
businessId: Script-Commands_ylim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 y 轴范围，支持 `plot` 和 `image` 绘制的图形。

**语法**
|代码| 描述|
|:---|:---|
|`ylim(y_lim);`|使用指定数值为当前图形设置 y 轴范围。参数 *y_lim* 必须为形如 `[y_min, y_max]` 的二元素向量，其中 `y_max` 为大于 `y_min` 的数值。| 
|`ylim(fig_id, y_lim);`|使用指定数值为由 *fig_id* 指定的图形设置 y 轴范围。| 

**示例**

```msf
x=linspace(1, 10, 100);
y=sin(x);

figure;
plot(x, y);
ylim([-1, 1]);
xlabel('x');
ylabel('y');
```
结果：
![ylim_example_sine_plot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylim_example_sine_plot.png)

**另见**
[`xlim`](xlim-zh.md)
