---
title: integrate
description: 介绍高等数学中 `integrate` 命令的用途、语法和示例。
keywords: integrate,Advanced Maths,高等数学
businessId: Script-Commands_integrate
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# integrate

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算多维积分。

**语法**
|代码|功能|
|:---|:---|
|`I = integrate(A, n, x1);`|根据对应维度的位置向量 *x1*，计算 *A* 在由 *n* 指定的维度上的积分。|
|`I = integrate(A, d, x1, x2, ...);`|分别根据各维度对应的位置向量 *x1*、*x2*、...，计算 *A* 在由向量 *d* 指定的多个维度上的积分。|

**示例**

示例 1：

计算输入二维数据的积分。

```msf

y=[1,2,3;4,5,6];

# (2.5-1)*0.5*1+(2.5-1)*0.5*4
# (2.5-1)*0.5*2+(2.5-1)*0.5*5
# (2.5-1)*0.5*3+(2.5-1)*0.5*6
r = integrate(y,1,[1,2.5])

```

结果：

```msf
r =
        3.75  
        5.25  
        6.75  
```

示例 2：
计算多维积分。

```msf
y=zeros(2,3,2,2);

y(:,:,1,1) = [1,2,3;4,5,6];
y(:,:,2,1) = [7,8,9;10,11,12];
y(:,:,1,2) = [13,14,15;16,17,18];
y(:,:,2,2) = [19,20,21;22,23,24];


# integrate first and third dimensions
r = integrate(y, [1,3], [1,2], [1,4])
```

结果：

```msf
r =
          16.5          52.5
          19.5          55.5
          22.5          58.5
```
