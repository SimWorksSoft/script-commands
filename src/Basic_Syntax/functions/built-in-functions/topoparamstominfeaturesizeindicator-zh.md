---
title: topoparamstominfeaturesizeindicator
description: 介绍函数中 `topoparamstominfeaturesizeindicator` 命令的用途、语法和示例。
keywords: topoparamstominfeaturesizeindicator,Functions,函数
businessId: Script-Commands_topoparamstominfeaturesizeindicator
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstominfeaturesizeindicator

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

在拓扑优化中，`topoparamstominfeaturesizeindicator` 是一个底层核心函数，用于计算当前设计的最小特征尺寸约束指标。它与 `topoparamstominfeaturegradient` 共同构成最小特征尺寸约束的自动化实现机制，确保在可制造性（即满足最小线宽和间距要求）与性能之间取得平衡。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `indicator = topoparamstominfeaturesizeindicator(params, rho);` | `params` 为控制特征尺寸约束和滤波参数的结构体；`rho` 为原始设计变量矩阵；`indicator` 为标量，表示当前设计违反约束的程度。 |

`params` 结构体参数说明

| 名称 | 单位 | 默认值 | 描述 |
| :--- | :--- | :--- | :--- |
| `filter_radius` | m | 2e-7 | 滤波半径，定义尺寸约束的精度。 |
| `beta` | | 12 | 投影滤波器的陡峭度；值越大，材料之间的过渡越锐利。 |
| `eta` | | 0.5 | 二值化阈值，取值范围为 [0,1]。小于 0.5 时设计偏向低介电常数材料，大于 0.5 时偏向高介电常数材料。 |
| `dx` / `dy` / `dz` | m | | 设计区域的网格间距。对于二维拓扑优化，`dz` 必须设为 0。 |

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
params.eta_e=0.75;
params.eta_d=0.25;

topo_rho=zeros(151,91);

topo_rho(30:40,:)=1;
topo_rho(20:30,20:30)=0.75;
topo_rho(50:75,50:75)=1;
topo_rho(80:85,80:85)=0.5;

# compute the indicator that violate the mini-feature
violation = topoparamstominfeaturesizeindicator(params,topo_rho)
```

**另见**

[`topoparamstominfeaturegradient`](topoparamstominfeaturegradient-zh.md)
