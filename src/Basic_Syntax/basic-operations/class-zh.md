---
title: class
description: 介绍基本操作中 `class` 命令的用途、语法和示例。
keywords: class,Basic Operations,基本操作
businessId: Script-Commands_class
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# class

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回一个用于标识对象 A 类型的字符串。有效的类别包括 num、string、struct、cell 和 function。

**语法**
|代码|功能|
|:---|:---|
|`out = class( A );`|标识 *A* 的类别。|
|`out = A.class;`|标识 *A* 的类别。|

**示例**

```msf
m = 1;
if(class(m) == 'num') 

   m = m + 1;
end

m
```

结果：

```msf
m =
             2
```

**另见**
[`show`](show-zh.md), [`type`](type-zh.md)
