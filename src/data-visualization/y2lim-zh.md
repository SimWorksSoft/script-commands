---
title: y2lim
description: 介绍数据可视化中 `y2lim` 命令的用途、语法和示例。
keywords: y2lim,Data Visualization,数据可视化
businessId: Script-Commands_y2lim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# y2lim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 y2 轴范围，支持 `plot` 和 `image` 绘制的图形。

**语法**
|代码| 功能|
|:---|:---|
|`y2lim(y2_lim);`|使用指定数值为当前图形设置 y2 轴范围。参数 *y2_lim* 必须为形如 `[y2_min, y2_max]` 的二元素向量，其中 `y2_max` 为大于 `y2_min` 的数值。|
|`y2lim(fig_id, y2_lim);`|使用指定数值为由 *fig_id* 指定的图形设置 y2 轴范围。|

**示例**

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
结果：
![img/y2lim_example_y1_y2.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/y2lim_example_y1_y2.png)

**另见**
[`ylim`](ylim-zh.md), [`xlim`](xlim-zh.md)
