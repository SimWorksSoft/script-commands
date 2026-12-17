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
**Description**
String to decimal conversion.
The `strtod` function converts its argument 'STR' from string class to numeric class. `strtod` stands for 'string to decimal'.

`strtod` will return a `NaN` (Not a Number) if it cannot recognize a string, or an element of a string matrix, as a number.
**Syntax**
|Code|Function|
|:---|:---|
|`out = strtod( 'STR' );`|The `strtod` function converts its argument 'STR' from string class to numeric class.|
