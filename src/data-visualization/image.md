---
title: image
description: Draws an image according to the designated data.
keywords: image,Data Visualization,数据可视化
businessId: Script-Commands_image
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# image

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Draws an image according to the designated data. 

**Syntax**
|Code|Function|
|:---|:---|
|`image(z);`|Draws an image according to the designated data *z*. |
|`image(x, y, z);`|Draws an image according to the designated data *z* versus *x*, *y*. |

**Example**
Show the 2D Gaussian distribution using image function.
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
Result:
![image_example.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/image_example.png)

**See also**
[`figure`](figure.md), [`plot`](plot.md)
