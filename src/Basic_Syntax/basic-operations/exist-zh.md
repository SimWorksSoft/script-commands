---
title: exist
description: 介绍基本操作中 `exist` 命令的用途、语法和示例。
keywords: exist,Basic Operations,基本操作
businessId: Script-Commands_exist
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# exist

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Checks the existence of a variable.

The `exist` function returns TRUE (1) if VAR exists, and FALSE (0), if VAR does not exist. VAR is any valid variable name.

If you need to know if a variable exists, and if it is a function or data, then use the `exist` function in conjunction with the class or type functions.

**Syntax**
|Code|Function|
|:---|:---|
|`out = exist( 'var_name' );`|Checks the existence of a variable named 'var_name'.|

**Example**
```msf
a = 3;
        

exist('a')
            
```
Result:
```msf
val =
             1

```

**See also**
[`class`](class-zh.md), [`type`](type-zh.md), [`who`](who-zh.md), [`what`](what-zh.md)
