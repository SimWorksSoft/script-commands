---
title: addattribute
description: Adds specific attributes to the defined dataset.
keywords: addattribute,Script Variables,变量和常量
businessId: Script-Commands_addattribute
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# addattribute

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds specific attributes to the defined dataset.

**Syntax**
|Code| Function|
|:---|:---|
|`R.addattribute("a_name",a);`|Adds the scalar attribute named *a_name* whose value is  *a* to the dataset *R*.|
|`R.addattribute("a_name",ax,ay,az);`|Adds the vector attribute named *a_name* whose value is *a_vector* to the existing dataset *R*. The components of the vector are *ax*, *ay* and *az*. |
|`R.addattribute("a_name", [data]);`|Adds the attribute "a_name" to the unstructured dataset R.|

where `[data]` can be in one of the forms below:
- vertex_scalar_attribute[npts; nparameter_1; nparameter_2; ...; 1]
- vertex_vector_attribute[npts; nparameter_1; nparameter_2; ...; 3]

npts is the number of vertices, the length of geometric parameters 'x', 'y', 'z'.

**Example**
```msf
### generate a matrix dataset
x = 3;
y = 4;
z = 5;
p1 = 1;
p2 = 2;
matrixdata = matrixdataset('test_dataset');
matrixdata.addparameter('x', 1:x);
matrixdata.addparameter('y', 1:y);
matrixdata.addparameter('z', 1:z);
matrixdata.addparameter('p1', p1, 'p2', p2);
matrixdata.addattribute('attr_scalar', rand(x,y,z));
matrixdata.addattribute('attr_vector', rand(x,y,z), rand(x,y,z), rand(x,y,z));
visualize(matrixdata);

### generate an unstructured dataset
# Coordinates
 x = [ 0; 1; 0; 0];
 y = [ 0; 0; 1; 0];
 z = [ 0; 0; 0; 1];
#point A; B; C; D;

# Attribute
Attribute = [1;2;3;4];

# Connectivity matrix
C = [1,2,3,4];#The four points of ABCD are connected to form a tetrahedron

unstructureddata = unstructureddataset("dataset",x,y,z,C);
unstructureddata.addparameter("Parameter",1);
unstructureddata.addattribute("Attribute",Attribute);
visualize(unstructureddata);
```

Results:
![matrixdataset](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_addattribute_matrixdataset.png)

![unstructureddataset](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_addattribute_unstructureddataset.png)

**See also**
[`dataset`](script-variables-overview.md#dataset), [`matrixdataset`](matrixdataset.md), [`unstructureddataset`](unstructureddataset.md), [`addparameter`](addparameter.md)
