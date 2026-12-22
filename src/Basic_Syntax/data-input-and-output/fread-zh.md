---
title: fread
description: 介绍数据的导入和导出中 `fread` 命令的用途、语法和示例。
keywords: fread,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fread
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fread

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从指定文件中按指定类型读取指定数量的数据，并以数值矩阵的形式返回结果。

**语法**
|代码|功能|
|:---|:---|
|`out = fread( FILENAME, NITEMS, TYPE, SWAPB )`|从名为 FILENAME（字符串）的文件中按指定类型 TYPE 读取指定数量（NITEMS）的数据，并以数值矩阵的形式返回结果。|

输入参数的含义如下：
- NITEMS
从名为 FILENAME 的文件中读取的 TYPE 类型对象的数量。如果 NITEMS 为 inf()，则 `fread` 将一直从名为 FILENAME 的文件中读取，直到文件末尾。

- TYPE
'char'
'unsigned char'
'short int'
'unsigned int'
'int'
'float'
'double'
- SWAPB
0 不交换字中的字节（默认）。
1 交换每个字中的字节。

**另见**
[`fseek`](../basic-operations/fseek-zh.md), [`fwrite`](fwrite-zh.md), [`fclose`](fclose-zh.md), [`fopen`](fopen-zh.md), [`write`](write-zh.md)
