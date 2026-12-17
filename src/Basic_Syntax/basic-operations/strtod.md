---
title: strtod
description: String to decimal conversion. The strtod function converts its argument 'STR' from string class to numeric class. strtod stands for 'string to decimal'.
keywords: strtod,Basic Operations,基本操作
businessId: Script-Commands_strtod
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# strtod

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
String to decimal conversion.
The `strtod` function converts its argument 'STR' from string class to numeric class. `strtod` stands for 'string to decimal'.

`strtod` will return a `NaN` (Not a Number) if it cannot recognize a string, or an element of a string matrix, as a number.
**Syntax**
|Code|Function|
|:---|:---|
|`out = strtod( 'STR' );`|The `strtod` function converts its argument 'STR' from string class to numeric class.|
