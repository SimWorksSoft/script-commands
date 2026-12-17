---
title: rlim
description: Sets the r-axis limits, supports figure of polar.
keywords: rlim,Data Visualization,数据可视化
businessId: Script-Commands_rlim
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# rlim

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the r-axis limits, supports figure of `polar`. 

**Syntax**
|Code|Function|
|:---|:---|
|`rlim(r_lim);`| Sets the r-axis limits for the current polar figure with the specified number. The parameter *r_lim* must be a two-element vector of the form [r_min, r_max], where r_max is a numeric value greater than r_min. |
|`rlim(fig_id, r_lim);`|Sets r-axis limits for the  polar figure designated by *fig_id* with specified number. The parameter *r_lim* must be a two-element vector of the form [r_min, r_max], where r_max is a numeric value greater than r_min.  |
|`rlim('auto');`|Sets the r-axis limits back to the original values.|

**Example**
Create a polar plot and change the r-axis limits.

```msf 
phi = linspace(0, 2*pi, 500);
r = cos(3*phi);

figure;
polar(phi, r);
rlim([0, 2]);
```
Result:
![rlim_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/rlim_example.png)

**See also**
[`thetalim`](thetalim.md)
