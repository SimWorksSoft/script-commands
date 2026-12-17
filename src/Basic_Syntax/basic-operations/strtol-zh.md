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
**Description**
String to integer conversion.

The `strtol` functions converts its argument 'STR' from string class to numeric class. `strtol` stands for 'string to long-int'. The second (optional) argument BASE, specifies the conversion base. Valid values for BASE are between 2 and 32. BASE defaults to 10 if not specified.
`strtol` will return a `NaN` (Not a Number) if it cannot recognize a string, or an element of a string matrix, as a number.

**Syntax**
|Code|Function|
|:---|:---|
|`out = strtol( 'STR' , BASE )`|Converts argument 'STR' from string class to numeric class.|
