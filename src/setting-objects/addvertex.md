---
title: addvertex
description: Adds a vertex to the selected polygon structure.
keywords: addvertex,Setting Objects,对象设置
businessId: Script-Commands_addvertex
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addvertex

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a vertex to the selected polygon structure.

**Syntax**
|Code|Function|
|:---|:---|
|`addvertex(cord_1, cord_2, order_num);`|Adds a vertex to the selected polygon structure. The first and second input numbers are the first and second coordinates of the new vertex respectively. The new vertex is specified as *(order_num + 1)* th vertex in all vertices.|
|`addvertex(cord_1, cord_2, order_num, k);`|Adds a vertex to the *k* th selected polygon structure. The first and second input numbers are the first and second coordinates of the new vertex respectively. The new vertex is specified as *(order_num + 1)* th vertex in all vertices. The objects are ordered by their location in the object tree. The uppermost selected object is given the index 1, and the index numbers increase as you go down the tree. |

**See also**
[`delvertex`](delvertex.md)
