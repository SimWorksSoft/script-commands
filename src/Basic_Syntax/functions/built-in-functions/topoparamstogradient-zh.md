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

**描述**

`topoparamstogradient` 用于逆向设计工作流中，计算目标函数相对于拓扑优化参数的梯度场。它与 `topoparamstoindex` 协同工作。

**语法**

|代码|功能|
|:---|:---|
|`dF_drho = topoparamstogradient(params, rho, dF_dEps);`|参数 `params` 和 `rho` 的要求与 `topoparamstoindex` 一致。`dF_dEps` 为目标函数相对于介电常数分布的梯度场，`dF_drho` 为输出的目标函数相对于原始拓扑参数的梯度场。|

**另见**

[`topoparamstoindex`](topoparamstoindex-zh.md)
