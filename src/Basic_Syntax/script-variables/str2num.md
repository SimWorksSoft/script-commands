---
title: str2num
description: Converts character array to numeric array.
keywords: str2num,Script Variables,变量和常量
businessId: Script-Commands_str2num
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# str2num

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts character array to numeric array.

**Syntax**
|Code |Function|
|:---|:---|
|`num_arr = str2num(chr_arr);` |Converts character array to numeric array. The input can include spaces, commas, and semicolons to indicate separate elements. If `str2num` cannot parse the input as numeric values, then it will print the error statement.|

**Example**

```msf
chr_arr = '100 200 300';

num_arr = str2num(chr_arr)

```

Result :
```msf
num_arr =
           100           200           300
```
