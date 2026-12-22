---
title: isfield
description: 介绍基本操作中 `isfield` 命令的用途、语法和示例。
keywords: isfield,Basic Operations,基本操作
businessId: Script-Commands_isfield
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isfield

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
检查结构体是否包含指定字段。

**语法**
|代码| 功能|
|:---|:---|
|`tf=isfield(S,field_name)`|检查结构体 *S* 是否包含由 *field_name* 指定的字段。如果 *S* 包含该字段，则输出 *tf* 为逻辑值 1（true）；否则为逻辑值 0（false）。如果 *S* 不是结构体，则 `isfield` 返回 false。|

**示例**

``` msf
s=struct(a=2,b=3)
            
isfield(s,'a')  # returns 1 when contains the element
            
isfield(s,'a2') # returns 0 when not contains
            
isfield(2,'a')  # return 0 when first argument is not a struct
      
```

结果：

```msf
s =
  struct with fields:
    a: 2
    b: 3
val =
             1
val =
             0
val =
             0
```
