---
title: members
description: 介绍变量和常量中 `members` 命令的用途、语法和示例。
keywords: members,Script Variables,变量和常量
businessId: Script-Commands_members
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# members

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
确定变量具有哪些属性。

`members` 函数接收一个变量作为参数（`L`），并返回一个包含该对象成员名称的字符串向量。

例如：
`x = members ($$)` 将创建一个行向量并赋值给 `x`，该行向量包含全局符号表中所有元素的名称。

`members` 函数在与 `for` 循环配合使用时最为实用。`members` 的返回结果可以用作循环索引，从而允许用户对对象中的各个元素进行操作。

**语法**
|代码| 功能|
|:---|:---|
|`members(var)`|确定变量 *var* 具有哪些属性。|
|`out = members ( L )`|返回对象的成员名称。|

**示例**
```msf
a = ones(3,4);
members(a)

```

结果：
```msf
val =
nr  nc  n  class  type  storage  

```

```msf
a = rand(2, 3)

members( a )
```

结果：

```msf
a =
   0.399200201  -0.277332842 -0.0150899477
   -1.76820695   0.611103237   0.456874043
val =
nr  nc  n  class  type  storage  
```

**另见**
[`dot(.)`](dot-operator-zh.md), [`type`](../basic-operations/type-zh.md)
