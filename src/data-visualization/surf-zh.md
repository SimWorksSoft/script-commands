---
title: surf
description: 介绍数据可视化中 `surf` 命令的用途、语法和示例。
keywords: surf,Data Visualization,数据可视化
businessId: Script-Commands_surf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# surf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
绘制三维空间曲面图。

**语法**
|代码|功能|
|:---|:---|
|`surf(x, y, z, F);`|绘制三维空间曲面。数据 *F* 通过颜色表示，参数 *x*、*y*、*z* 为坐标数据。参数 *x*、*y* 可以是向量或矩阵，但 *z* 必须是与 *F* 维度相同的矩阵。`surf` 函数先使用 x、y、z 绘制曲面（在某些情况下可视为函数 `z = z(x, y)` 的图像），再根据矩阵 *F* 渲染曲面上各点的颜色。|
|`surf(x, y, F);`|绘制三维空间曲面。参数 *x*、*y* 可以是向量或矩阵。这等价于 `surf(x, y, F, F)`。|
|`surf(F);`|绘制三维空间曲面。x 和 y 坐标分别为 *F* 中元素的列索引和行索引。*F* 同时也用于渲染曲面上各点的颜色。|

下图说明了 `surf` 函数如何处理输入参数：

![surf_function_introduction.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_function_introduction.jpg)

>使用 `surf(x, y, F)` 时：
>
>(1) 如果 *x、y* 为向量，向量 *x* 的长度为 N，*y* 的长度为 M，曲面数据 *F* 的大小为 M × N。
>
>(2) 如果 *x、y* 为矩阵，则矩阵 *x*、*y*、*F* 具有相同的大小 M × N。
>
>使用 `surf(x, y, z, F)` 时：
>
>(1) 如果 *x、y* 为向量，*x* 的长度为 N，*y* 的长度为 M，*z* 和 *F* 具有相同的大小 M × N。
>
>(2) 如果 *x、y* 为矩阵，则矩阵 *x、y、z、F* 具有相同的大小 M × N。

**示例**
示例 1：

`surf` 函数使用前三个参数 x0、y0、G 绘制曲面，使用第四个参数确定曲面上各点的颜色。

```msf
# prepare data
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2); # for the convenience of multiplying factor in some cases
G = exp(-(d).^2); # 2D Gaussian distribution


# the color (also value) matrix is G
figure;
surf(x0,y0,G,G);
xlabel('x');
ylabel('y');
title('Gaussian-surf: color matrix is G');


# the color (also value) matrix is -G
figure;
surf(x0,y0,G,-G);
xlabel('x');
ylabel('y');
title('Gaussian-surf: color matrix is -G');
```

结果：

![surf_example0_ColorMatrixG.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example1_ColorMatrixG.png)

![surf_example0_ColorMatrixNegativeG](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example1_ColorMatrixNegativeG.png)

示例 2：
使用 `surf` 函数绘制高斯分布 E 关于 x、y 的曲面图。
```msf
# prepare data
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure;
surf(x0,y0,E);
xlabel('x');
ylabel('y');
title('Gaussian-surf');
```
![surf_example_three_parameter.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example_three_parameter.png)

示例 3：
当输入 4 个参数时，第 3 个参数定义 z 轴位置，第 4 个参数决定曲面颜色。
在运行示例 2 的代码后继续运行以下代码。

```msf
z = zeros(size(x)); # set z all to 0
figure;
surf(x, y, z, E);
xlabel('x');
ylabel('y');
title('Gaussian-surf');
```
![surf_example_four_parameter.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example_four_parameter.png)

示例 4：

通常 `surf` 函数使用三个输入参数即可，但绘制辐射方向图时需要全部 4 个参数。
使用 `surf` 函数绘制辐射方向图。
```msf
# prepare E data in Cartesian coordinate system
x0 = linspace(-2, 2, 200);
y0 = linspace(-2, 2, 200);
[x,y] = meshgrid(x0, y0);
d = sqrt((x-0).^2 + (y-0).^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# when in spherical coordinate system
E_size = size(E);
numv = E_size(1);
numt = E_size(2);

theta = linspace(0, pi, numv);   # theta [0, pi]
phi = linspace(0, 2*pi, numt);   # phi [0, 2*pi]
[T,U] = meshgrid(phi, theta);

# convert spherical coordinate theta,phi,r to Cartesian coordinate x,y,z  
X = sin(U).*cos(T);
Y = sin(U).*sin(T);
Z = cos(U);

# surf draw
figure;
surf(X, Y, Z, abs(E));
title('surf-radiation pattern_1');


X = sin(U).*cos(T).*abs(E);
Y = sin(U).*sin(T).*abs(E);
Z = cos(U).*abs(E);


figure();
surf(X, Y, Z, abs(E));
title('surf-radiation pattern_2');
```

结果：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example3_radiation_1.png)

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/surf_example3_radiation_2.png)
