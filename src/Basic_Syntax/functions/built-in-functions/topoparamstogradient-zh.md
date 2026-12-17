---
title: topoparamstogradient
description: 介绍函数中 `topoparamstogradient` 命令的用途、语法和示例。
keywords: topoparamstogradient,Functions,函数
businessId: Script-Commands_topoparamstogradient
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# topoparamstogradient

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**Description**
`topoparamstogradient` is used in the inverse design workflow to calculate the gradient field of the objective function with respect to the topology optimization parameters. It is synergistic with `topoparamstoindex`.

**Syntax**
|Code|Function|
|:---|:---|
|`dF_drho = topoparamstogradient(params, rho, dF_dEps);`| The parameters `params` and `rho` are consistent with the requirements of `topoparamstoindex`. `dF_dEps` is the gradient field of the objective function with respect to the permittivity distribution. `dF_drho` is the output gradient field of the objective function with respect to the original topology parameters.|

**See also**
[`topoparamstoindex`](topoparamstoindex-zh.md)
