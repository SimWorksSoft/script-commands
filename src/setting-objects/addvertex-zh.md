---
title: addvertex
description: 介绍对象设置中 `addvertex` 命令的用途、语法和示例。
keywords: addvertex,Setting Objects,对象设置
businessId: Script-Commands_addvertex
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addvertex

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向所选多边形结构添加一个顶点。

**语法**
|代码|功能|
|:---|:---|
|`addvertex(cord_1, cord_2, order_num);`|向所选多边形结构添加一个顶点。第一个和第二个输入数值分别为新顶点的第一和第二坐标。新顶点在所有顶点中被指定为第 *(order_num + 1)* 个顶点。|
|`addvertex(cord_1, cord_2, order_num, k);`|向第 *k* 个所选多边形结构添加一个顶点。第一个和第二个输入数值分别为新顶点的第一和第二坐标。新顶点在所有顶点中被指定为第 *(order_num + 1)* 个顶点。对象按其在对象树中的位置排序：最上方的所选对象索引为 1，沿对象树向下索引依次递增。|

**另见**
[`delvertex`](delvertex-zh.md)
