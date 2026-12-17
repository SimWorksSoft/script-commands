---
title: topoparamstominfeaturegradient
description: topoparamstominfeaturegradient is a low-level function in topology optimization used to compute the gradient of the minimum feature size constraint. It works...
keywords: topoparamstominfeaturegradient,Functions,函数
businessId: Script-Commands_topoparamstominfeaturegradient
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstominfeaturegradient

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
`topoparamstominfeaturegradient` is a low-level function in topology optimization used to compute the gradient of the minimum feature size constraint. It works in conjunction with `topoparamstominfeaturesizeindicator` to provide gradient‑based optimizers with sensitivity information, guiding the design toward satisfying manufacturability constraints while optimizing performance.

**Syntax** 
| Code | Function |
| :--- | :--- |
| `grad = topoparamstominfeaturegradient(params, rho);` | `params` is a structure controlling the feature size constraint and filtering parameters (same as in `topoparamstominfeaturesizeindicator`). `rho` is the design variable matrix. `grad` is a matrix of the same size as `rho` containing the gradient of the constraint indicator with respect to each design variable. |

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

**See also**
[`topoparamstominfeaturesizeindicator`](topoparamstominfeaturesizeindicator.md)
