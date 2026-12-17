---
title: thetalim
description: Sets theta-axis limits,supports figure of polar.
keywords: thetalim,Data Visualization,数据可视化
businessId: Script-Commands_thetalim
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# thetalim

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets theta-axis limits,supports figure of `polar`.

**Syntax**
|Code| Description|
|:---|:---|
|`thetalim(theta_lim);`|Sets theta-axis limits for the current polar figure with the specified number. The parameter *theta_lim* must be a two-element vector of the form [theta_min, theta_max], where theta_max is a numeric value greater than theta_min. |
|`thetalim(fig_id, theta_limit);`|Sets theta-axis limits for the  polar figure designated by *fig_id* with specified number. The parameter *theta_lim* must be a two-element vector of the form [theta_min, theta_max], where theta_max is a numeric value greater than theta_min.|
|`thetalim('auto');`|Sets the theta-axis limits back to the original values. |

**Example**
Create a polar plot and change the theta-axis limits.
```msf
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
thetalim([0, 180]);

```

Result:
![thetalim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/thetalim_example.png)

**See also**
[`rlim`](rlim.md)
