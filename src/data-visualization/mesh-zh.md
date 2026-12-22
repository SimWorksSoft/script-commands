---
title: mesh
description: 介绍数据可视化中 `mesh` 命令的用途、语法和示例。
keywords: mesh,Data Visualization,数据可视化
businessId: Script-Commands_mesh
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# mesh

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
绘制三维线框网格图。

该函数的语法和用法与 `surf` 函数类似。二者的区别在于 `mesh` 函数仅绘制线框网格，不渲染曲面。

**语法**
|代码|功能|
|:---|:---|
|`mesh(x, y, z, F);`|绘制三维线框网格图。数据 *F* 通过颜色表示，参数 *x*、*y*、*z* 为坐标数据。参数 *x*、*y* 可以是向量或矩阵，但 *z* 必须是与 *F* 维度相同的矩阵。`mesh` 函数先使用 x、y、z 绘制线框网格，再根据矩阵 *F* 渲染网格上各点的颜色。|
|`mesh(x, y, F);`|绘制三维线框网格图。参数 *x*、*y* 可以是向量或矩阵。这等价于 `mesh(x, y, F, F)`。|
|`mesh(F);`|绘制三维线框网格图。x 和 y 坐标分别为 *F* 中元素的列索引和行索引。*F* 同时也用于渲染网格上各点的颜色。|

**示例**

示例 1：

`mesh` 函数使用前三个参数 x0、y0、G 绘制线框网格，使用第四个参数确定网格上各点的颜色。

```msf
# prepare data
x0 = linspace(-2, 2, 50);
y0 = linspace(-2, 2, 50);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2); # for the convenience of multiplying factor in some cases
G = exp(-(d).^2); # 2D Gaussian distribution


# the color (also value) matrix is G
figure;
mesh(x0,y0,G,G);
xlabel('x');
ylabel('y');
title('Gaussian-mesh: color matrix is G');


# the color (also value) matrix is -G
figure;
mesh(x0,y0,G,-G);
xlabel('x');
ylabel('y');
title('Gaussian-mesh: color matrix is -G');
```

结果：

![mesh_example1_ColorMatrixG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example1_ColorMatrixG.png)

![mesh_example1_ColorMatrixNegativeG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example1_ColorMatrixNegativeG.png)

示例 2：

```msf

x0 = linspace(-2, 2, 50);
y0 = linspace(-2, 2, 50);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure();
mesh(x0, y0, E);
xlabel('x');
ylabel('y');
title('Gaussian-mesh');
```
结果：
![mesh_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/mesh_example.png)

**另见**
[`surf`](surf-zh.md)
