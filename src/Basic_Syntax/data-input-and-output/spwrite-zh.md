---
title: spwrite
description: 介绍数据的导入和导出中 `spwrite` 命令的用途、语法和示例。
keywords: spwrite,Data Input and Output,数据的导入和导出
businessId: Script-Commands_spwrite
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# spwrite

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将稀疏矩阵写入指定文件。

`spwrite` 函数至少接受两个参数。第 1 个参数是用于标识目标写入文件的字符串。文件以写入权限打开，原有内容将被清除。矩阵写入完成后关闭文件。

稀疏矩阵的默认格式为内部存储格式：按行压缩存储（compressed row-wise storage）。

第三个参数为可选参数，是一个字符串，用于指定默认或可选的输出格式。该字符串的值可以是 `'sparse'`（默认）或 `'graph'`。`'graph'` 输出格式生成的文件适用于 Metis 或 Chaco 图划分/重排序软件。

**语法**
|代码| 功能 |
|:---|:---|
|`out = spwrite( FILENAME, SPM, FORMAT )`|按指定格式 *FORMAT* 将稀疏矩阵 *SPM* 写入名为 *FILENAME* 的文件中。|

**另见**
[`write`](write-zh.md)
