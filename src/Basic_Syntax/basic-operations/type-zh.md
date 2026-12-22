---
title: type
description: 介绍基本操作中 `type` 命令的用途、语法和示例。
keywords: type,Basic Operations,基本操作
businessId: Script-Commands_type
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# type

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回对象的类型。

**语法**
|代码| 功能|
|:---|:---|
|`out = type ( A )`|返回一个字符串，用于描述对象 A 中所含元素的类型。对象的有效类型取决于该对象的类别。例如，矩阵的有效类型可以是 *real*、*complex* 和 *string*，具体由其包含的元素决定。如果输入对象是包含名为 *type* 字段的结构体，则 `type` 函数将返回该成员的内容。|
|`A.type`|也可以通过使用 `type` 成员引用来确定对象中所含元素的类型。|

**示例**
```msf
mat_real = [1, 2, 3];
mat_complex = [1+2i, 3+4i];
st = struct('x': 0, 'type': 'This is the type information.');

mat_real.type

mat_complex.type

st.type

```

结果：
```msf
val =
real  
val =
complex  
val =
This is the type information.   
```

**另见**
[`class`](class-zh.md), [`show`](show-zh.md)
