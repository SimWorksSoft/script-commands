---
title: addattribute
description: 介绍变量和常量中 `addattribute` 命令的用途、语法和示例。
keywords: addattribute,Script Variables,变量和常量
businessId: Script-Commands_addattribute
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# addattribute

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
向已定义的数据集添加指定属性。

**语法**
|代码| 功能|
|:---|:---|
|`R.addattribute("a_name",a);`|向数据集 *R* 添加名为 *a_name*、值为 *a* 的标量属性。|
|`R.addattribute("a_name",ax,ay,az);`|向现有数据集 *R* 添加名为 *a_name*、值为 *a_vector* 的矢量属性，矢量的分量为 *ax*、*ay* 和 *az*。|
|`R.addattribute("a_name", [data]);`|向非结构化数据集 *R* 添加属性 "a_name"。|

其中 `[data]` 可以为以下形式之一：
- vertex_scalar_attribute[npts; nparameter_1; nparameter_2; ...; 1]
- vertex_vector_attribute[npts; nparameter_1; nparameter_2; ...; 3]

npts 为顶点数量，即几何参数 'x'、'y'、'z' 的长度。

**示例**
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

结果：
![matrixdataset](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_addattribute_matrixdataset.png)

![unstructureddataset](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_addattribute_unstructureddataset.png)

**另见**
[`dataset`](script-variables-overview-zh.md#dataset), [`matrixdataset`](matrixdataset-zh.md), [`unstructureddataset`](unstructureddataset-zh.md), [`addparameter`](addparameter-zh.md)
