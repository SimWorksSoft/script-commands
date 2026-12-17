---
title: topoparamstominfeaturesizeindicator
description: In topology optimization, topoparamstominfeaturesizeindicator is a low-level core function that computes the minimum feature size constraint metric for the...
keywords: topoparamstominfeaturesizeindicator,Functions,函数
businessId: Script-Commands_topoparamstominfeaturesizeindicator
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstominfeaturesizeindicator

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**
In topology optimization, `topoparamstominfeaturesizeindicator` is a low-level core function that computes the minimum feature size constraint metric for the current design. Together with `topoparamstominfeaturegradient`, it forms the automated implementation mechanism for minimum feature size constraints, ensuring a balance between manufacturability (i.e., satisfying minimum line width and spacing requirements) and performance.

**Syntax**

| Code | Function |
| :--- | :--- |
| `indicator = topoparamstominfeaturesizeindicator(params, rho);` | `params` is a structure controlling the feature size constraint and filtering parameters. `rho` is the original design variable matrix. `indicator` is a scalar representing the degree of violation of the constraint for the current design. |

`params` Structure Parameter Description

| Name | Unit | Default | Description |
| :--- | :--- | :--- | :--- |
| `filter_radius` | m | 2e-7 | Filter radius, defining the precision of the size constraint. |
| `beta` | | 12 | Steepness of the projection filter; larger values lead to sharper transitions between materials. |
| `eta` | | 0.5 | Binarization threshold; values are in the range [0,1]. Values <0.5 bias the design toward the lower permittivity material, >0.5 toward the higher permittivity material. |
| `dx` / `dy` / `dz` | m | | Grid spacing in the design region. For 2D topology optimization, `dz` must be set to 0. |

**Example**  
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

**See also**
[`topoparamstominfeaturegradient`](topoparamstominfeaturegradient.md)
