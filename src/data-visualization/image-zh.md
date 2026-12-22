---
title: image
description: 介绍数据可视化中 `image` 命令的用途、语法和示例。
keywords: image,Data Visualization,数据可视化
businessId: Script-Commands_image
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# image

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
根据指定数据绘制图像。

**语法**
|代码|功能|
|:---|:---|
|`image(z);`|根据指定数据 *z* 绘制图像。|
|`image(x,y,z);`|根据指定数据 *z* 关于 *x*、*y* 绘制图像。|

**示例**
使用 `image` 函数显示二维高斯分布。
```msf
# prepare data
x0 = linspace(-2, 2, 500);
y0 = linspace(-2, 2, 500);
[x,y] = meshgrid(x0, y0);
d = sqrt(x.^2 + y.^2);
E = exp(-(d).^2); # 2D Gaussian distribution

# show image
figure;
image(x0, y0, E);
xlabel('x');
ylabel('y');
title('2D Gaussian');
```
结果：
![image_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/image_example.png)

**另见**
[`figure`](figure-zh.md), [`plot`](plot-zh.md)
