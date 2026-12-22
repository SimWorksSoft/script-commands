---
title: delvertex
description: 介绍对象设置中 `delvertex` 命令的用途、语法和示例。
keywords: delvertex,Setting Objects,对象设置
businessId: Script-Commands_delvertex
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# delvertex

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
删除所选多边形结构的指定顶点。

**语法**
|代码|功能|
|:---|:---|
|`delvertex(ver_order_num);`|删除所选多边形结构的第 *(ver_order_num + 1)* 个顶点。|
|`delvertex(ver_order_num, k);`|删除第 *k* 个所选多边形结构的第 *(ver_order_num + 1)* 个顶点。对象按其在对象树中的位置排序：最上方的所选对象索引为 1，沿对象树向下索引依次递增。|

**示例**
通过删除顶点将矩形结构转换为三角形结构。

```msf
switchtoZXview;
Vertex = [1, 1; 1, -1; -1, -1; -1, 1].*1e-6; # vertices, unit: m
VertexNum = length(Vertex); # number of vertices

# add a polygon structure
addpoly(0, 0, 0);
set('name', 'NewTriangle');
set('vertices', Vertex);

select('NewTriangle');
delvertex(VertexNum - 1); # delete the vertex whose order number is 4
```

**另见**
[`addvertex`](addvertex-zh.md)
