---
title: setstr
description: Translates a vector of integers to a string of ASCII characters. setstr converts a vector of integers in n to a string of ASCII characters. Only integer values...
keywords: setstr,Basic Operations,基本操作
businessId: Script-Commands_setstr
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# setstr

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Translates a vector of integers to a string of ASCII characters.
`setstr` converts a vector of integers in n to a string of ASCII characters. Only integer values between 0 and 127 will be converted successfully. Nonprintable characters will be translated to their symbols surrounded by braces.

This is useful when `fread` is used to read "char" type data from a file. `fread` returns an integer vector.

```msf
name=fread(file_name,8,"char");
sname=setstr(name);
```

The example lines above will read in 8 bytes of characters into integer vector name. Then name is converted to a string sname by `setstr`.

This file is a substitute for the same in matlab by Derrick Early.

**Syntax**
|Code|Function|
|:---|:---|      
|`S = setstr( n );`|Translates vector *n* of integers to a string of ASCII characters.|
