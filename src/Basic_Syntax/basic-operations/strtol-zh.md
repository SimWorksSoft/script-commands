---
title: strtol
description: 介绍基本操作中 `strtol` 命令的用途、语法和示例。
keywords: strtol,Basic Operations,基本操作
businessId: Script-Commands_strtol
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# strtol

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将字符串转换为整数。

`strtol` 函数将其参数 `'STR'` 从字符串类型转换为数值类型。`strtol` 代表“string to long-int”（字符串转长整型）。第二个（可选）参数 BASE 指定转换进制，有效取值范围为 2 到 32。若未指定，BASE 默认为 10。
如果无法将字符串或字符串矩阵中的某个元素识别为数字，`strtol` 将返回 `NaN`（非数字，Not a Number）。

**语法**
|代码|功能|
|:---|:---|
|`out = strtol( 'STR' , BASE )`|将参数 `'STR'` 从字符串类型转换为数值类型。|
