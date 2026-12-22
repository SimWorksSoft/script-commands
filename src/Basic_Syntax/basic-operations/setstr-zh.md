---
title: setstr
description: 介绍基本操作中 `setstr` 命令的用途、语法和示例。
keywords: setstr,Basic Operations,基本操作
businessId: Script-Commands_setstr
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# setstr

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将整数向量转换为 ASCII 字符串。
`setstr` 将整数向量 n 转换为 ASCII 字符串。仅 0 到 127 之间的整数值可以成功转换。不可打印字符将被转换为用花括号括起来的符号。

当使用 `fread` 从文件中读取 `"char"` 类型数据时，此函数非常有用。`fread` 会返回一个整数向量。

```msf
name=fread(file_name,8,"char");
sname=setstr(name);
```

上述示例代码将读取 8 个字节的字符存入整数向量 `name`，随后通过 `setstr` 将 `name` 转换为字符串 `sname`。

此文件是 Derrick Early 为 MATLAB 中同名函数编写的替代实现。

**语法**
|代码|功能|
|:---|:---|      
|`S = setstr( n );`|将整数向量 *n* 转换为 ASCII 字符串。|
