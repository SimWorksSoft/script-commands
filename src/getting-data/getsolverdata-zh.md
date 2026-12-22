---
title: getsolverdata
description: 介绍数据获取中 `getsolverdata` 命令的用途、语法和示例。
keywords: getsolverdata,Getting Data,数据获取
businessId: Script-Commands_getsolverdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsolverdata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
获取当前求解器中的数据。

**语法**
|代码|功能|
|:---|:---|
|`getsolverdata('solver_results');`|获取当前求解器中的数据。|

**示例**
从 3D FDTD 求解器中获取名为 'dimension' 的数据。
```msf
dim=getsolverdata('dimension')

dim
```
结果：
```msf
dim =
             3
```
**另见**
[`getdata`](getdata-zh.md)
