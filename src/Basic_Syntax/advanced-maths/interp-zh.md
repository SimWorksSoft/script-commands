---
title: interp
description: 介绍高等数学中 `interp` 命令的用途、语法和示例。
keywords: interp,Advanced Maths,高等数学
businessId: Script-Commands_interp
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# interp

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算线性插值。

**语法**
|代码|功能|
|:---|:---|
|`interp(D, x, x1);`|根据原始数据 *D* 和原始坐标 *x*，计算新坐标 *x1* 处的一维线性插值。|
|`interp(D, x, y, x1, y1);`|根据原始数据 *D* 和原始坐标 *x, y*，计算新坐标 *x1, y1* 处的二维线性插值。|
|`interp(D, x, y, z, x1, y1, z1);`|根据原始数据 *D* 和原始坐标 *x, y, z*，计算新坐标 *x1, y1, z1* 处的三维线性插值。|
|`interp(D, x, y, z, t, x1, y1, z1, t1);`|根据原始数据 *D* 和原始坐标 *x, y, z, t*，计算新坐标 *x1, y1, z1, t1* 处的四维线性插值。|

**示例**
```msf

# 2D linear interpolation
x = linspace(-2*pi, 2*pi, 100);
y = linspace(-2*pi, 2*pi, 100);
data = zeros(length(y), length(x));

for (i = 1:length(x))
        for (j = 1:length(y))
                data(j, i) = sin(sqrt(x(i)^2 + y(j)^2));
        end
end

figure();
image(x, y, data);
xlabel('x');
ylabel('y');
title('data');


x_new = linspace(-5, 5, 20);
y_new = linspace(-5, 5, 20);
data_new =interp(data, x, y, x_new, y_new);

figure();
image(x_new, y_new, data_new);
xlabel('x_new');
ylabel('y_new');
title('data_new');
 
```
结果：
原始数据（data）：
![interp_example_initial_data.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/interp_example_initial_data.png)

新数据（data_new）：
![interp_example_new_data.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/interp_example_new_data.png)

**另见**
[`pchip`](pchip-zh.md)
