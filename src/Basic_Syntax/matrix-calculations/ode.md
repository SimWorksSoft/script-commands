---
title: ode
description: Integrates Ordinary Differential Equations.
keywords: ode,Matrix Calculations,矩阵运算
businessId: Script-Commands_ode
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# ode

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Integrates Ordinary Differential Equations.

`ode` integrates a system of N first order ordinary differential equations of the form:
$$dy(i)/dt = f(t, y(1), y(2), ..., y(N))$$

y(i) given at t.

The arguments to `ode` are:

- rhsf
A function that evaluates dy(i)/dt at t. The function takes two arguments and returns dy/dt. An example that generates dy/dt for Van der Pol's equation is shown below.
```msf
function xp = vdpol(t, x)
    xp = zeros(2, 1);
    xp(1) = x(1) * (1 - x(2)^2) - x(2);
    xp(2) = x(1);
end;
```

- ystart
The initial values of y, y(tstart).

- tstart
The initial value of the independent variable.

- tend
The final value of the independent variable.

- dtout
The output interval. The vector y will be saved at tstart, increments of tstart + dtout, and tend. If dtout is not specified, then the default is to store output at 101 values of the independent variable.

- relerr
The relative error tolerance. Default value is 1e-6.

- abserr
The absolute error tolerance. At each step, `ode` requires that:
$$abs(local error) <= abs(y)*relerr + abserr$$

For each component of the local error and solution vectors. The default value is 1e-6.

- uout
Optional. A user-supplied function that computes an arbitrary output during the integration. The *uout* S must return a row-matrix at each dtout during the integration. It is entirely up to the user what to put in the matrix. The matrix is used to build up a larger matrix of the output, with one row for each dtout. The resulting matrix is returned by `ode` when the integration is complete.

The Fortran source code for `ode` is completely explained and documented in the text, 'Computer Solution of Ordinary Differential Equations: The Initial Value Problem' by L. F. Shampine and M. K. Gordon.

**Syntax**
|Code| Function|
|:---|:---|
|`out = ode( rhsf, tstart, tend, ystart, dtout, relerr, abserr, uout );`|Integrates a system of N first order ordinary differential equations.|

**See also**
[`backsub`](backsub.md), [`filter`](../advanced-maths/filter.md)
