---
title: isreal
description: 介绍基本操作中 `isreal` 命令的用途、语法和示例。
keywords: isreal,Basic Operations,基本操作
businessId: Script-Commands_isreal
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isreal

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
检测矩阵是否全部为实数。

**语法**
|代码|功能|
|:---|:---|
|`out = isreal ( A )`|`isreal` 检测其参数 A：如果 A 的所有元素均为实数，则返回 TRUE（1）；如果 A 中存在任何复数元素，则返回 FALSE（0）。|

**另见**
[`any`](../basic-maths/any-zh.md)
