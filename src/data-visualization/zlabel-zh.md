---
title: zlabel
description: 介绍数据可视化中 `zlabel` 命令的用途、语法和示例。
keywords: zlabel,Data Visualization,数据可视化
businessId: Script-Commands_zlabel
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# zlabel

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
为 `surf`、`surfsph`、`vectorplot` 绘制的图形设置 z 轴标签。

**语法**
|代码|功能|
|:---|:---|
|`zlabel('z_label');`|将当前 `surf`、`surfsph` 或 `vectorplot` 图形的 z 轴标签设置为 *z_label*。|
|`zlabel(fig_id, 'z_label');`|将由 *fig_id* 指定的 `surf`、`surfsph` 或 `vectorplot` 图形的 z 轴标签设置为 *z_label*。|

**示例**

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
结果：

![zlabel_example_sea_shell.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/zlabel_example_sea_shell.png)

**另见**
[`xlabel`](xlabel-zh.md), [`ylabel`](ylabel-zh.md)
