---
title: delvertex
description: Deletes the specified vertex of the selected polygon structure.
keywords: delvertex,Setting Objects,对象设置
businessId: Script-Commands_delvertex
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# delvertex

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Deletes the specified vertex of the selected polygon structure.

**Syntax**
|Code|Function|
|:---|:---|
|`delvertex(ver_order_num);`|Deletes the *(ver_order_num + 1)* th vertex of the selected polygon structure.|
|`delvertex(ver_order_num, k);`|Deletes the *(ver_order_num + 1)* th vertex of the *k* th selected polygon structure. The objects are ordered by their location in the object tree. The uppermost selected object is given the index 1, and the index numbers increase as you go down the tree. |

**Example**
Convert a rectangle structure to a triangle structure by deleting its vertex.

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

**See also**
[`addvertex`](addvertex.md)
