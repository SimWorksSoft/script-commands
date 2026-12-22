---
title: issymm
description: 介绍基本操作中 `issymm` 命令的用途、语法和示例。
keywords: issymm,Basic Operations,基本操作
businessId: Script-Commands_issymm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# issymm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
检测矩阵是否对称。

**语法**
|代码|功能|
|:---|:---|
|`out = issymm ( A )`|如果参数 A 是对称矩阵（或厄米特矩阵），`issymm` 返回 TRUE（1）；如果 A 不是对称矩阵（或厄米特矩阵），则返回 FALSE（0）。|
