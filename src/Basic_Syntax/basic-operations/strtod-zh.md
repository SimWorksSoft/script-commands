---
title: strtod
description: 介绍基本操作中 `strtod` 命令的用途、语法和示例。
keywords: strtod,Basic Operations,基本操作
businessId: Script-Commands_strtod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# strtod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将字符串转换为十进制数值。
`strtod` 函数将其参数 `'STR'` 从字符串类型转换为数值类型。`strtod` 代表“string to decimal”（字符串转十进制数）。

如果无法将字符串或字符串矩阵中的某个元素识别为数字，`strtod` 将返回 `NaN`（非数字，Not a Number）。
**语法**
|代码|功能|
|:---|:---|
|`out = strtod( 'STR' );`|`strtod` 函数将其参数 `'STR'` 从字符串类型转换为数值类型。|
