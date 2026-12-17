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
**Description**
Reads graph data from designated file.

**Syntax**
|Code|Function|
|:---|:---|
|`readgraph('file_path');`|Reads data of the unweighted graph from the designated file. The returned matrix A is a sparse matrix which can be seen as the adjacent matrix of the graph. The correct format of the file read by readgraph function is explained below.|

The correct format of the file read by `readgraph` function is as follows:
```msf
num_vertices(number of vertices) num_edge(number of edges)
adjacent vertex indexes of the first vertex:   a11 a12 … 
adjacent vertex indexes of the second vertex:  a21 a22 …
…
```

The following is a correct instance:
```msf
3 2
2 3
1
1
```

**See also**
[`readb`](readb-zh.md)
