---
title: smithchart
description: 介绍数据可视化中 `smithchart` 命令的用途、语法和示例。
keywords: smithchart,Data Visualization,数据可视化
businessId: Script-Commands_smithchart
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# smithchart

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
绘制史密斯圆图（Smith chart）。

**语法**
|代码|功能|
|:---|:---|
|`smithchart(Z);`|根据数据 *Z* 绘制史密斯圆图。|
|`smithchart(Z, 'line_type');`|根据数据 *Z*，使用由 *'line_type'* 指定的线型、标记和颜色绘制史密斯圆图。|
|`smithchart(Z, 'line_type', Z_norm);`|使用归一化阻抗 *Z_norm* 绘制史密斯圆图。用于归一化的默认阻抗为 50 欧姆。|
|`smithchart(Z, 'line_type', Z_norm, equal_aspect_ratio);`|使用归一化阻抗 *Z_norm*（默认归一化阻抗为 50 欧姆）和等纵横比参数 *equal_aspect_ratio* 绘制史密斯圆图。|

**示例**
根据数据 Z 绘制史密斯圆图。
```msf
Z = 50*(3+1i*linspace(-50, 50, 101)); 

smithchart(Z, 'r');
```
结果：
![smithchart_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/smithchart_example.png)

**另见**
[`polar`](polar-zh.md)
