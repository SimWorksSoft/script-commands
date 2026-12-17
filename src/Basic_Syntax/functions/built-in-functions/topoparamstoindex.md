---
title: topoparamstoindex
description: topoparamstoindex is a dedicated script function for topology optimization in inverse design, and it is exclusively used in the topology optimization workflow...
keywords: topoparamstoindex,Functions,函数
businessId: Script-Commands_topoparamstoindex
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstoindex

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`topoparamstoindex` is a dedicated script function for topology optimization in inverse design, and it is exclusively used in the topology optimization workflow of inverse design. The core function of this function is to map the topology optimization parameters of the device structure to the corresponding permittivity distribution.

**Syntax**
|Code|Function|
|:---|:---|
|`eps = topoparamstoindex(params, rho);`|`params` is a structure that controls the filter parameters. `rho` is the original structural parameter matrix in topology optimization (normalized to the range [0,1]). `eps` is the permittivity distribution output by topology optimization (with the same matrix dimension as `rho`).|

`params` Structure Parameter Description

|Name|Unit|Default|Description|
|:---|:---|:---|:---|
|`beta`||1|The steepness of the filter optimization. The larger the value, the steeper the transition of the topology parameters, and the clearer the gradient characteristics of the objective function.|
|`dx`/`dy`/`dz`|m||The width setting of the filter. Currently, only 2D topology optimization is supported, and `dz` needs to be set to 0.|
|`eps_levels`|||The permittivity levels, corresponding to the permittivity when the topology parameter `rho=0` and `rho=1` respectively. The second value needs to be larger than the first one.|
|`eta`||0.5|The binarization threshold of the filter. When the value is less than 0.5, the optimization tends to the permittivity corresponding to `rho=0`; when the value is greater than 0.5, it tends to the permittivity corresponding to `rho=1`.|
|`filter_radius`|m|2e-7|The filter radius, which determines the minimum length of the feature size and smoothes the structural optimization.|

**Example**
```msf
clear;
clc;

params = struct(beta=1;dx=2e-8;dy=2e-8;dz=0;eps_levels=[2.0736,7.84];eta=0.5;filter_radius=5e-7); # Configure filter parameters
rho = rand(100, 100); # Generate random topology optimization parameters
eps = topoparamstoindex(params, rho);
```

**See also**
[`topoparamstogradient`](topoparamstogradient.md)
