---
title: topoparamstoindex
description: 介绍函数中 `topoparamstoindex` 命令的用途、语法和示例。
keywords: topoparamstoindex,Functions,函数
businessId: Script-Commands_topoparamstoindex
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstoindex

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

`topoparamstoindex` 是逆向设计中用于拓扑优化的专用脚本函数，专门应用于逆向设计的拓扑优化工作流中。该函数的核心功能是将器件结构的拓扑优化参数映射为对应的介电常数分布。

**语法**

|代码|功能|
|:---|:---|
|`eps = topoparamstoindex(params, rho);`|`params` 为控制滤波器参数的结构体；`rho` 为拓扑优化中的原始结构参数矩阵（归一化至 [0,1] 范围）；`eps` 为拓扑优化输出的介电常数分布（矩阵维度与 `rho` 相同）。|

`params` 结构体参数说明

|名称|单位|默认值|描述|
|:---|:---|:---|:---|
|`beta`||1|滤波优化的陡峭度。该值越大，拓扑参数的过渡越陡峭，目标函数的梯度特征越明显。|
|`dx`/`dy`/`dz`|m||滤波器的宽度设置。目前仅支持二维拓扑优化，`dz` 需设为 0。|
|`eps_levels`|||介电常数水平，分别对应拓扑参数 `rho=0` 和 `rho=1` 时的介电常数。第二个值需大于第一个值。|
|`eta`||0.5|滤波器的二值化阈值。当该值小于 0.5 时，优化趋向于 `rho=0` 对应的介电常数；当大于 0.5 时，趋向于 `rho=1` 对应的介电常数。|
|`filter_radius`|m|2e-7|滤波半径，决定特征尺寸的最小长度，并对结构优化进行平滑处理。|

**示例**

```msf
clear;
clc;

params = struct(beta=1;dx=2e-8;dy=2e-8;dz=0;eps_levels=[2.0736,7.84];eta=0.5;filter_radius=5e-7); # Configure filter parameters
rho = rand(100, 100); # Generate random topology optimization parameters
eps = topoparamstoindex(params, rho);
```

**另见**

[`topoparamstogradient`](topoparamstogradient-zh.md)
