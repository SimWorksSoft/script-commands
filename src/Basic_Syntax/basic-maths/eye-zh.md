---
title: eye
description: 介绍基础数学中 `eye` 命令的用途、语法和示例。
keywords: eye,Basic Maths,基础数学
businessId: Script-Commands_eye
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# eye

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
创建指定大小的单位矩阵。

如果输入为包含两个元素的矩阵 A，则 A 的第 1 个元素决定新矩阵的行数，第 2 个元素决定新矩阵的列数。

提供矩阵输入方式是为了使以下用法生效：

`eye( size( X ) )`

**语法**
|代码|功能|
|:---|:---|
|`eye(S1, S2)`|创建一个对角线元素为 1、其余元素为 0 的矩阵，其行数和列数由两个标量指定（S1 为行数，S2 为列数）。如果 S1 等于 S2，则新创建的矩阵为单位矩阵。|
|`eye(A)`|创建一个对角线元素为 1、其余元素为 0 的矩阵，其行数和列数由 1 \* 2 矩阵指定（A(1) 为行数，A(2) 为列数）。|

**另见**
[`ones`](ones-zh.md), [`zeros`](zeros-zh.md)
