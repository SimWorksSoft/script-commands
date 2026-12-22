---
title: getnumber
description: 介绍数据获取中 `getnumber` 命令的用途、语法和示例。
keywords: getnumber,Getting Data,数据获取
businessId: Script-Commands_getnumber
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getnumber

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
返回对象树中选中对象的数量。

**语法**
|代码|功能|
|:---|:---|
|`getnumber`|返回对象树中选中对象的数量。|

**示例**

添加三个对象并选中它们。
```msf
addpoly;
addrect;
addcircle;

selectall; # select three objects

getnumber

```

结果：
```msf
val =
             3

```

**另见**
[`select`](../setting-objects/select-zh.md)
