---
title: ode
description: 介绍矩阵运算中 `ode` 命令的用途、语法和示例。
keywords: ode,Matrix Calculations,矩阵运算
businessId: Script-Commands_ode
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# ode

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
常微分方程数值积分。

`ode` 对如下形式的 N 个一阶常微分方程组进行积分：
$$dy(i)/dt = f(t, y(1), y(2), ..., y(N))$$

其中 y(i) 在 t 处给定。

`ode` 的参数如下：

- rhsf
用于在 t 处计算 dy(i)/dt 的函数。该函数接受两个参数并返回 dy/dt。下面展示了用于计算 Van der Pol 方程 dy/dt 的示例。
```msf
function xp = vdpol(t, x)
    xp = zeros(2, 1);
    xp(1) = x(1) * (1 - x(2)^2) - x(2);
    xp(2) = x(1);
end;
```

- ystart
y 的初始值，即 y(tstart)。

- tstart
自变量的初始值。

- tend
自变量的终止值。

- dtout
输出时间间隔。向量 y 将在 tstart、按 tstart + dtout 递增的位置以及 tend 处保存。如果未指定 dtout，则默认在自变量的 101 个值处存储输出。

- relerr
相对误差容限。默认值为 1e-6。

- abserr
绝对误差容限。在每一步中，`ode` 要求局部误差向量和解向量的每个分量都满足：
$$abs(local error) <= abs(y)*relerr + abserr$$

默认值为 1e-6。

- uout
可选参数。用户自定义函数，用于在积分过程中计算任意输出。在积分过程中的每个 dtout 处，*uout* 必须返回一个行矩阵。矩阵中存放的内容完全由用户决定。该矩阵用于构建一个更大的输出矩阵，每个 dtout 对应一行。积分完成后，`ode` 将返回该结果矩阵。

`ode` 的 Fortran 源代码在 L. F. Shampine 和 M. K. Gordon 所著的《Computer Solution of Ordinary Differential Equations: The Initial Value Problem》一书中有完整的解释和文档说明。

**语法**
|代码| 功能|
|:---|:---|
|`out = ode( rhsf, tstart, tend, ystart, dtout, relerr, abserr, uout );`|对 N 个一阶常微分方程组进行数值积分。|

**另见**
[`backsub`](backsub-zh.md), [`filter`](../advanced-maths/filter-zh.md)
