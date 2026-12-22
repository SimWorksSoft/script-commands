---
title: writem
description: 介绍数据的导入和导出中 `writem` 命令的用途、语法和示例。
keywords: writem,Data Input and Output,数据的导入和导出
businessId: Script-Commands_writem
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# writem

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
按指定格式将矩阵数据写入文件。

`writem` 与 `readm` 相对应。`writem` 以通用格式将矩阵数据写入由第 1 个参数指定的文件中。

所使用的格式为：
```msf
line 1:     value[1;1]     ...  value[1;ncol] \n
...
line nrow:  value[nrow;1]  ...  value[nrow;ncol] \n
```   

`writem` 可写入实数和复数数值矩阵以及字符串矩阵（尽管 `readm` 只能读取实数数值矩阵）。复数矩阵会以单个 `2*nrow` 行、`ncolumn` 列的实数矩阵形式写入。稀疏矩阵则对矩阵中的每个元素以三元组（行 列 值）的形式写入。

`writem` 在写入 A 后不会关闭文件，文件保持打开状态以便根据需要继续写入。可以调用 `fclose` 显式关闭文件。

**语法**
|代码| 功能 |
|:---|:---|
|`out = writem ( 'filename' , A )`|以 ASCII 格式写入矩阵。|

**示例**
```msf
a = [1, 2, 3];
writem("stdout.txt", a)
fclose("stdout.txt")
```

**另见**
[`fclose`](fclose-zh.md), [`getline`](../basic-operations/getline-zh.md), [`fopen`](fopen-zh.md), [`readm`](readm-zh.md), [`write`](write-zh.md)
