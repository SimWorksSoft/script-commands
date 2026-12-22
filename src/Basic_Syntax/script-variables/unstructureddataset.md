---
title: unstructureddataset
description: Creates an empty unstructured dataset. Unstructured dataset represents a dataset associated with arbitrary x/y/z coordinate in space, along with a connectivity...
keywords: unstructureddataset,Script Variables,变量和常量
businessId: Script-Commands_unstructureddataset
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# unstructureddataset

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates an empty unstructured dataset.
Unstructured dataset represents a dataset associated with arbitrary x/y/z coordinate in space, along with a connectivity matrix that defines how these points are connected to form lines, surfaces, or volumes. Like matrixdataset, unstructured datasets can be parameterized, and can contain an arbitrary number of attributes and parameters.

**Syntax**
|Code| Function|
|:---|:---|
|`unstructureddataset(x,y,z,C);`|Creates an empty unstructured dataset associated with the coordinates x/y/z and a connectivity matrix to connect them. Arguments 'x', 'y' and 'z' must be the same length; equivalent to the total number of points. The argument 'C' should be a matrix of integers where the number of rows is equal to the number of shapes in the mesh, the number of columns should be 2 (line segments), 3 (triangles) or 4 (tetrahedra), and values should be integers.|
|`unstructureddataset("dts_name",x,y,z,C);`|Create an empty unstructured dataset named *'dst_name'* associated with the coordinates x/y/z and a connectivity matrix to connect them.|

**Example**

1. Create an unstructured dataset named `'data'` and add a parameter and an attribute.

```msf
x = [0; 1; 0; 0];
y = [0; 0; 1; 0];
z = [0; 0; 0; 1];
C = [1, 2, 3, 4]; # connectivity matrix (a tetrahedron)
V = [0; 1; 2; 3]; # scalar attribute defined on the 4 vertices

dataset = unstructureddataset('data', x, y, z, C);
dataset.addparameter("V_bias", 1);
dataset.addattribute("V", V);
```

2. Get raw data with `getdata` and create an unstructured dataset.

```msf
m = "FDCharge::monitor"; # monitor name
x = getdata(m, "electrostatics", "x");
y = getdata(m, "electrostatics", "y");
z = getdata(m, "electrostatics", "z");
C = getdata(m, "electrostatics", "elements");
V = getdata(m, "electrostatics", "V");

uds = unstructureddataset('electrostatics', x, y, z, C);
uds.addattribute("V", V);
```

3. Access data in the created dataset.

```msf
params = uds.getparameter();           # list all parameter names
attrs = uds.getattribute();            # list all attribute names

x_val = uds.x;                         # get vertex coordinate x
C_val = uds.elements;                  # get connectivity matrix
V_val = uds.getattribute("V");         # get attribute using getattribute
V_val2 = uds.V;                        # get attribute using dot operator
```

**See also**
[`dataset`](script-variables-overview.md#dataset), [`matrixdataset`](matrixdataset.md), [`rectilineardataset`](rectilineardataset.md), [`addparameter`](addparameter.md), [`addattribute`](addattribute.md), [`getdata`](../../getting-data/getdata.md), [`getparameter`](../../getting-data/getparameter.md), [`getattribute`](../../getting-data/getattribute.md)
