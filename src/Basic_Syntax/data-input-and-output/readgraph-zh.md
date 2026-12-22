---
title: readgraph
description: 介绍数据的导入和导出中 `readgraph` 命令的用途、语法和示例。
keywords: readgraph,Data Input and Output,数据的导入和导出
businessId: Script-Commands_readgraph
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# readgraph

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从指定文件中读取图（graph）数据。

**语法**
|代码|功能|
|:---|:---|
|`readgraph('file_path');`|从指定文件中读取无权图的数据。返回的矩阵 A 是一个稀疏矩阵，可视为该图的邻接矩阵。`readgraph` 函数所读取文件的正确格式说明如下。|

`readgraph` 函数读取文件的正确格式如下：
```msf
num_vertices(number of vertices) num_edge(number of edges)
adjacent vertex indexes of the first vertex:   a11 a12 … 
adjacent vertex indexes of the second vertex:  a21 a22 …
…
```

以下是一个正确的示例：
```msf
3 2
2 3
1
1
```

**另见**
[`readb`](readb-zh.md)
