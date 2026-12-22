---
title: addplanarsolid
description: 介绍对象设置中 `addplanarsolid` 命令的用途、语法和示例。
keywords: addplanarsolid,Setting Objects,对象设置
businessId: Script-Commands_addplanarsolid
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addplanarsolid

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

向求解器中添加一个平面实体结构。

**语法**

|代码|功能|
|:---|:---|
|`addplanarsolid;`|在原点 (0,0,0) 处添加一个默认的平面实体结构（矩形）。|
|`addplanarsolid(x, y, z);`|在指定坐标 (x, y, z) 处添加一个默认的平面实体结构。|
|`addplanarsolid(vertices, facets);`|根据提供的顶点和面片数据，在原点处添加一个自定义平面实体结构。`vertices` 是顶点坐标矩阵，每行表示一个顶点的 (x, y, z) 坐标。`facets` 定义各个面，可以是矩阵或元胞数组，包含每个面的顶点索引（按右手定则顺序连接）。|
|`addplanarsolid(x, y, z, vertices, facets);`|使用提供的顶点和面片数据，在指定坐标 (x, y, z) 处添加一个自定义平面实体结构。|

**示例**
```msf
# Define the 8 vertex coordinates for a polyhedron (in microns)
vtx=[0,0,0;1,0,0;1,1,0;0,1,0;0,0,2;1,0,2;1,1,2;0,1,2]*1e-6;

# Define vertex indices for 7 faces (connected in right-hand rule order)
a=cell(7,1);
for(i=1:7)
    a{i}=cell(1);
end
a{1}{1}=[1,4,3,2];
a{2}{1}=[1,5,8,4];
a{3}{1}=[1,2,6,5];
a{4}{1}=[2,3,6];
a{5}{1}=[3,8,6];
a{6}{1}=[3,4,8];
a{7}{1}=[5,6,8];

# Add the custom planar solid at the origin
addplanarsolid(vtx,a);
```

**另见**
[`addpoly`](addpoly-zh.md)
