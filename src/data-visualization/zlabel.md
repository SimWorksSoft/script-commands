---
title: zlabel
description: Sets the z-axis label for surf, surfsph, vectorplot figure.
keywords: zlabel,Data Visualization,数据可视化
businessId: Script-Commands_zlabel
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# zlabel

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the z-axis label for `surf`, `surfsph`, `vectorplot` figure.

**Syntax**
|Code|Function|
|:---|:---|
|`zlabel('z_label');`|Sets the z-axis label of current `surf`, `surfsph` or `vectorplot` figure as *z_label*. |
|`zlabel(fig_id, 'z_label');`|Sets the z-axis label of `surf`, `surfsph` or `vectorplot` figure designated by *fig_id* as *z_label*. |

**Example**

```msf
# prepare data
a = 2;
b = 6*pi;
c = 3*pi;

u0 = linspace(0, b, 300);
v0 = linspace(0, c, 300);
[u,v] = meshgrid(u0,v0);

X = a.*(exp(u./b)-1).*cos(u).*(cos(v/2)).^2;
Y = a.*(1-exp(u./b)).*sin(u).*(cos(v/2)).^2;
Z = exp(u./b).*sin(v)-exp(u./c)-sin(v)+1;

# show image
figure();
surf(X, Y, Z, Z);
zlabel('hight');
title('sea shell');
```
Result:

![zlabel_example_sea_shell.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/zlabel_example_sea_shell.png)

**See also**
[`xlabel`](xlabel.md), [`ylabel`](ylabel.md)
