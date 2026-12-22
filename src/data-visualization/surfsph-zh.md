---
title: surfsph
description: 介绍数据可视化中 `surfsph` 命令的用途、语法和示例。
keywords: surfsph,Data Visualization,数据可视化
businessId: Script-Commands_surfsph
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# surfsph

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
绘制辐射方向图。
该函数用于绘制辐射方向图。使用 `surfsph(phi, theta, r, F)` 绘图时，数值 F 为由 theta 和 phi 定义的 theta-phi-r 空间曲面网格上的数值（同时也是颜色）。特别地，`r` 是第 3 轴的位置，而不是数值。

**语法**
|代码|功能|
|:---|:---|
|`surfsph(phi, theta, r, F)`|绘制辐射方向图。参数 *phi*、*theta*、*r* 分别为坐标数组，参数 *F* 为场矩阵（曲面上的数值或颜色）。参数 *phi*、*theta* 可以是向量或矩阵，但 *r* 必须是与 *F* 维度相同的矩阵。`surfsph` 函数先使用 *phi*、*theta*、*r* 绘制曲面（在某些情况下可视为函数 `r = r(phi, theta)` 的图像），再根据矩阵 *F* 渲染曲面上各点的颜色。|
|`surfsph(phi, theta, F);`|绘制辐射方向图。参数 *phi*、*theta*、*F* 分别为坐标数组。这等价于 `surfsph(phi, theta, F, F)`。|
|`surfsph(F)`|绘制辐射方向图。x 和 y 坐标分别为 *F* 中元素的列索引和行索引。*F* 同时也用于渲染曲面上各点的颜色。|

**示例**

示例 1：

`surfsph` 函数使用前三个参数 Phi、Theta、R 绘制曲面，使用第四个参数确定曲面上各点的颜色。

```msf
# prepare data
phi = linspace(0, 2.*pi, 45);  # phi [0,2*pi]
theta = linspace(0, pi, 75);   # theta [0,pi]
[Phi, Theta] = meshgrid(phi, theta);

R = ones(length(theta), length(phi));
F = cos(0.5 * Theta);

# the color (also value) matrix is F
figure;
surfsph(Phi, Theta, R, F);
title("color matrix: F");

# the color (also value) matrix is -F
figure;
surfsph(Phi, Theta, R, -F);
title("color matrix: -F");

```
结果：

![surfsph_example_1_ColorMatrixF.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_1_ColorMatrixF.png)

![surfsph_example_1_ColorMatrixNegativeF.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_1_ColorMatrixNegativeF.png)

示例 2：

```msf
# theta,phi data
theta = linspace(0, pi, 75);   # theta [0,pi]
phi = linspace(0, 2.*pi, 45);  # phi [0,2*pi]
[T,U] = meshgrid(phi, theta);

n = 10;
psi = pi/2.*(cos(U)-1)-pi/10;
E = sin(pi/2/n).*sin(n.*psi/2)./sin(psi/2);

X = sin(U).*cos(T);
Y = sin(U).*sin(T);
Z = cos(U);

# use surfsph to show image 
figure;
surfsph(T, U, abs(E)./abs(E));
title("surfsph-a classical antenna");


figure;
surfsph(T, U, abs(E)./abs(E),abs(E));
title("surfsph-a classical antenna:abs(E)");

```
结果：
surfsph-a classical antenna:

![surfsph_example_autocalculation.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_autocalculation.png)

surfsph-a classical antenna:abs(E):

![surfsph_example_abse.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surfsph_example_absE.png)

**另见**
[`surf`](surf-zh.md), [`mesh`](mesh-zh.md)

**特别说明：**
`surf` 函数和 `surfsph` 函数都可以绘制辐射方向图。`surf` 函数的位置输入 *x、y、z* 定义在笛卡尔坐标系中，而 `surfsph` 函数的位置输入 *theta、phi、R* 定义在球坐标系中。

以下示例用于说明 `surf` 函数与 `surfsph` 函数的区别。

```msf
numv = 75;
numt = 45;

theta = linspace(0, 1.*pi, numv);  # theta [0,pi]
phi = linspace(0, 2.*pi, numt);    # phi [0,2*pi]
[T,U] = meshgrid(phi, theta);


# a classical antenna
n = 10;
psi = pi/2.*(cos(U)-1)-pi/10;
E = sin(pi/2/n).*sin(n.*psi/2)./sin(psi/2);

# surfsph draw 
figure();
surfsph(T, U, abs(E), abs(E));
title('surfsph-a_classical_antenna');

# surf draw
# convert spherical coordinates to Cartesian coordinates
X = sin(U).*cos(T).*abs(E);
Y = sin(U).*sin(T).*abs(E);
Z = cos(U).*abs(E);
figure();
surf(X, Y, Z, abs(E));
title('surf-a_classical_antenna');


```
结果：
surfsph-a_classical_antenna:
![a_classical_antenna_using_surfsph.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/a_classical_antenna_using_surfsph.png)

surf-a_classical_antenna:
![a_classical_antenna_using_surf.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/a_classical_antenna_using_surf.png)
