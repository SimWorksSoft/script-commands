---
title: addplanarsolid
description: Adds a planar solid structure to the solver.
keywords: addplanarsolid,Setting Objects,对象设置
businessId: Script-Commands_addplanarsolid
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addplanarsolid

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**

Adds a planar solid structure to the solver.

**Syntax**

|Code|Function|
|:---|:---|
|`addplanarsolid;`|Adds a default planar solid structure (a rectangle) at the origin (0,0,0).|
|`addplanarsolid(x, y, z);`|Adds a default planar solid structure at the specified coordinates (x, y, z).|
|`addplanarsolid(vertices, facets);`| Adds a custom planar solid structure at the origin based on the provided vertex and facet data. `vertices` is a matrix of vertex coordinates, where each row represents the (x, y, z) coordinates of a vertex. `facets` defines the faces and can be a matrix or a cell array, containing the vertex indices for each face (connected in right-hand rule order). |
|`addplanarsolid(x, y, z, vertices, facets);`|Adds a custom planar solid structure at the specified coordinates (x, y, z) using the provided vertex and facet data.|

**Example**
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

**See also**
[`addpoly`](addpoly.md)
