---
title: getmaterialmodel
description: 介绍对象设置中 `getmaterialmodel` 命令的用途、语法和示例。
keywords: getmaterialmodel,Setting Objects,对象设置
businessId: Script-Commands_getmaterialmodel
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getmaterialmodel

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
获取指定材料在指定波长（单位：m）下的折射率或介电常数数据。

**语法**
|代码|功能|
|:---|:---|
|`getmaterialmodel('material_name', lambda, d_type);`|获取名为 *'material_name'* 的指定材料在指定波长 *lambda*（单位：m）下的折射率或介电常数数据。若 d_type 为 0，则返回介电常数的实部和虚部；若 d_type 为 1，则返回折射率的实部和虚部。|

>**注意：**
>
>如果输入参数 *lambda* 为标量或行向量，则返回一个 2 * N 的矩阵，其第一行和第二行分别为介电常数（d_type = 0）或折射率（d_type = 1）的实部和虚部，其中 N 为 *lambda* 的长度。
>
>如果输入参数 *lambda* 为列向量，则返回一个 N * 2 的矩阵，其第一列和第二列分别为介电常数（d_type = 0）或折射率（d_type = 1）的实部和虚部，其中 N 为 *lambda* 的长度。

**示例**
```msf
getmaterialmodel('Ag (Silver) - CRC', 1.24e-6, 1) # lambda: 1.24 um

```

结果：
```msf
val =
   0.280000206
    9.03000412
```
**另见**
[`getmaterial`](getmaterial-zh.md)
