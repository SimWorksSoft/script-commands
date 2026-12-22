---
title: rmfield
description: 介绍变量和常量中 `rmfield` 命令的用途、语法和示例。
keywords: rmfield,Script Variables,变量和常量
businessId: Script-Commands_rmfield
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# rmfield

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
移除指定结构体中的指定字段。

从结构体中移除指定的字段。

**语法**
|代码|功能|
|:---|:---|
|`rmfield('struct_name', 'field_name');`|移除指定结构体中的指定字段。|
|`rmfield(s,field)`|从结构体数组 *s* 中移除指定的一个或多个字段。可使用字符向量的元胞数组或字符串数组指定多个字段。|

**示例**
```msf
st = struct('var1':1, 'var2':2) # create a struct

rmfield(st, 'var1')

```

结果：
```msf
st =
  struct with fields:
    var1: 1
    var2: 2
val =
  struct with fields:
    var2: 2

```

移除指定的字段：
```msf
s=struct(a=3,b=5,c=5,d=6)
          
s=rmfield(s,['a','b']) # This can also be written as "s=rmfield(s,{'a','b'})" .
           
s    
```
结果：

```msf
s =
  struct with fields:
    a: 3
    b: 5
    c: 5
    d: 6
s =
  struct with fields:
    c: 5
    d: 6
s =
  struct with fields:
    c: 5
    d: 6

```

**另见**
[`struct`](struct-zh.md)
