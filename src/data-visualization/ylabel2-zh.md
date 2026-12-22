---
title: ylabel2
description: 介绍数据可视化中 `ylabel2` 命令的用途、语法和示例。
keywords: ylabel2,Data Visualization,数据可视化
businessId: Script-Commands_ylabel2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# ylabel2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置第二条 y 轴（y2 轴）的标签。

**语法**
|代码|描述|
|:---|:---|
|`ylabel2('y2_label');`|将当前图形的 y2 轴标签设置为 *'y2_label'*。|
|`ylabel2(fig_id, 'y2_label')`|将由 *fig_id* 指定的图形的 y2 轴标签设置为 *'y2_label'*。|

**示例**

```msf
x=linspace(pi,3*pi);
y1 = sin(x);
y2 = log(x); # natural logarithm function

figure;
plotyy(x, y1, x, y2, '*r', 'ob');
ylabel('y');  # set y1 axis label
ylabel2('y2'); # set y2 axis label
xlabel('x');

```
结果：
![ylabel2_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ylabel2_example.png)

**另见**
[`xlabel`](xlabel-zh.md)
