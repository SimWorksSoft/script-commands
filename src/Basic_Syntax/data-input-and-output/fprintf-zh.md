---
title: fprintf
description: 介绍数据的导入和导出中 `fprintf` 命令的用途、语法和示例。
keywords: fprintf,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fprintf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fprintf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
向文件进行格式化打印输出。

**语法**
|代码| 功能 |
|:---|:---|
|`out = fprintf ( file_num, format_string, var_1, var_2, ... )`|向文件进行格式化打印输出。|

- file_num
第 1 个参数决定输出发送到的目标文件。*file_num* 可通过 `fopen` 函数生成。

- format_string
有效的 `fprintf` 格式字符串，例如 `"%d"`。

- var_1, var_2, ...
*var_1*、*var_2*、... 为任意数量与格式字符串匹配的常量或变量。`fprintf` 无法将向量、矩阵、元胞、结构体对象作为一个整体打印输出。有效的打印对象为字符串、常量和标量。

**示例**

```msf
# write the string "str" into file "stdout.txt"

# open the file before writing
f = fopen("stdout.txt", "w+"); 

fprintf(f, "%s, %s", "Hello", "world!");

```

**另见**
[`printf`](printf-zh.md), [`sprintf`](sprintf-zh.md), [`write`](write-zh.md), [`fread`](fread-zh.md)
