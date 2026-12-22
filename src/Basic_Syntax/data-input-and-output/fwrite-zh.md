---
title: fwrite
description: 介绍数据的导入和导出中 `fwrite` 命令的用途、语法和示例。
keywords: fwrite,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fwrite
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fwrite

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
二进制流输出。

**语法**
|代码| 功能 |
|:---|:---|
|`out = fwrite ( 'file_name', type, data )`| `fwrite` 将 *data* 写入由 *'file_name'* 指定的文件中。*data* 会被强制转换或转换为 *type* 指定的数据类型。`fwrite` 大致模拟了 C 语言的 `fwrite` 库函数。*data* 可以是稠密数值矩阵或字符串矩阵。无需指定矩阵大小，因为整个矩阵都会被写入。如果 *data* 是字符串矩阵，则每个元素的第一个字符在强制转换为 *type* 类型后，将被写入名为 *file_name* 的文件中。允许的 *type* 参数为 num 和 string。 |

**另见**
[`fread`](fread-zh.md), [`fseek`](../basic-operations/fseek-zh.md), [`fclose`](fclose-zh.md), [`fopen`](fopen-zh.md), [`write`](write-zh.md)
