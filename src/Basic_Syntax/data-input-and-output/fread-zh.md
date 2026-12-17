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
**Description**
Reads specified number of data in the designated type from the designated file and returns the result in a numeric matrix.

**Syntax**
|Code|Function|
|:---|:---|
|`out = fread( FILENAME, NITEMS, TYPE, SWAPB )`|Reads specified number (NITEMS) of data in the designated type TYPE from file named FILENAME (a string) and returns the result in a numeric matrix.|

The meanings of the input parameters are as follows:
- NITEMS
Number of objects of type TYPE to read from file named FILENAME. If NITEMS is inf(), then `fread` will read from the file named FILENAME until end-of-file is reached.

- TYPE
'char'
'unsigned char'
'short int'
'unsigned int'
'int'
'float'
'double'
- SWAPB
0 Do not swap bytes in a word (default).
1 Do swap the bytes in each word.

**See also**
[`fseek`](../basic-operations/fseek-zh.md), [`fwrite`](fwrite-zh.md), [`fclose`](fclose-zh.md), [`fopen`](fopen-zh.md), [`write`](write-zh.md)
