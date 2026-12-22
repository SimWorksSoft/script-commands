---
title: rlim
description: 介绍数据可视化中 `rlim` 命令的用途、语法和示例。
keywords: rlim,Data Visualization,数据可视化
businessId: Script-Commands_rlim
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# rlim

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置 r 轴范围，支持 `polar` 绘制的图形。

**语法**
|代码|功能|
|:---|:---|
|`rlim(r_lim);`|使用指定数值为当前极坐标图设置 r 轴范围。参数 *r_lim* 必须为形如 `[r_min, r_max]` 的二元素向量，其中 `r_max` 为大于 `r_min` 的数值。|
|`rlim(fig_id, r_lim);`|使用指定数值为由 *fig_id* 指定的极坐标图设置 r 轴范围。参数 *r_lim* 必须为形如 `[r_min, r_max]` 的二元素向量，其中 `r_max` 为大于 `r_min` 的数值。|
|`rlim('auto');`|将 r 轴范围恢复为原始自动值。|

**示例**
创建极坐标图并修改 r 轴范围。

```msf 
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
rlim([0, 2]);
```
结果：
![rlim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/rlim_example.png)

**另见**
[`thetalim`](thetalim-zh.md)
