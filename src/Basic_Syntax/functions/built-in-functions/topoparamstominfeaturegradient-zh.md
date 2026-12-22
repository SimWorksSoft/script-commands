---
title: topoparamstominfeaturegradient
description: 介绍函数中 `topoparamstominfeaturegradient` 命令的用途、语法和示例。
keywords: topoparamstominfeaturegradient,Functions,函数
businessId: Script-Commands_topoparamstominfeaturegradient
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstominfeaturegradient

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

`topoparamstominfeaturegradient` 是拓扑优化中的底层函数，用于计算最小特征尺寸约束的梯度。它与 `topoparamstominfeaturesizeindicator` 配合使用，为基于梯度的优化器提供灵敏度信息，在优化性能的同时引导设计满足可制造性约束。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `grad = topoparamstominfeaturegradient(params, rho);` | `params` 为控制特征尺寸约束和滤波参数的结构体（与 `topoparamstominfeaturesizeindicator` 中相同）；`rho` 为设计变量矩阵；`grad` 为与 `rho` 尺寸相同的矩阵，包含约束指标相对于每个设计变量的梯度。 |

**示例**

```msf
clearall;

params=struct;
params.dx=2e-8;
params.dy=2e-8;
params.dz=0;
params.filter_radius=500e-9;
params.eta=0.5;
params.beta=12;
params.eps_levels=[2.0736,7.84];
params.eta_e=0.9;
params.eta_d=0.1;

topo_rho=zeros(151,91);
topo_rho(:,30:60)=1;
topo_rho(35:55,35:55)=0;
topo_rho(60:80,60:80)=1;

# compute the indicator that violates the mini-feature
violation = topoparamstominfeaturesizeindicator(params, topo_rho)

dI_drho = topoparamstominfeaturegradient(params, topo_rho);

figure;
image(dI_drho)
```

**另见**

[`topoparamstominfeaturesizeindicator`](topoparamstominfeaturesizeindicator-zh.md)
