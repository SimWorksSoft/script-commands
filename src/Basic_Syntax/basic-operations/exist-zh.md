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
**描述**
检查变量是否存在。

如果 VAR 存在，`exist` 函数返回 TRUE（1）；如果 VAR 不存在，则返回 FALSE（0）。VAR 可以是任意有效的变量名。

如果您需要判断某个变量是否存在，以及它是函数还是数据，可以将 `exist` 函数与 `class` 或 `type` 函数结合使用。

**语法**
|代码|功能|
|:---|:---|
|`out = exist( 'var_name' );`|检查名为 `'var_name'` 的变量是否存在。|

**示例**
```msf
a = 3;
        

exist('a')
            
```
结果：
```msf
val =
             1

```

**另见**
[`class`](class-zh.md), [`type`](type-zh.md), [`who`](who-zh.md), [`what`](what-zh.md)
