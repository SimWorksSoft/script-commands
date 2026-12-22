---
title: thetalim
description: 介绍数据可视化中 `thetalim` 命令的用途、语法和示例。
keywords: thetalim,Data Visualization,数据可视化
businessId: Script-Commands_thetalim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# thetalim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 theta 轴范围，支持 `polar` 绘制的图形。

**语法**
|代码| 描述|
|:---|:---|
|`thetalim(theta_lim);`|使用指定数值为当前极坐标图设置 theta 轴范围。参数 *theta_lim* 必须为形如 `[theta_min, theta_max]` 的二元素向量，其中 `theta_max` 为大于 `theta_min` 的数值。|
|`thetalim(fig_id, theta_limit);`|使用指定数值为由 *fig_id* 指定的极坐标图设置 theta 轴范围。参数 *theta_lim* 必须为形如 `[theta_min, theta_max]` 的二元素向量，其中 `theta_max` 为大于 `theta_min` 的数值。|
|`thetalim('auto');`|将 theta 轴范围恢复为原始自动值。|

**示例**
创建极坐标图并修改 theta 轴范围。
```msf
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
thetalim([0, 180]);

```

结果：
![thetalim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/thetalim_example.png)

**另见**
[`rlim`](rlim-zh.md)
