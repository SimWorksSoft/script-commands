---
title: .
description: 介绍用点号（`.`）访问变量属性的方法。
keywords: .,Script Variables,变量和常量
businessId: Script-Commands_dot-operator
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# .

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
查看指定变量的属性。

**语法**
|代码| 功能|
|:---|:---|
|`s = var.attr;`|查看指定变量 *var* 的属性 *attr*。|

下表列出了默认属性的含义：
|属性|含义|
|:---|:---|
|nr|矩阵的行数|
|nc|矩阵的列数|
|ndims|维度数量（多维矩阵）|
|dims|各维度大小（多维矩阵）|
|n|矩阵元素总数|
|nnz|非零元素数量（稀疏矩阵）|
|class|变量的类|
|type|变量的类型|
|storage|矩阵的存储模式|
|file|文件路径（用户函数）|

**示例**
```msf
b = ones(3,4);
members( b )
b.nr # view rows of a

```

结果：
```msf
val =
nr  nc  n  class  type  storage  
val =
             3
```
**另见**
[`members`](members-zh.md)
