---
title: isfield
description: Examines the struct to see if it includes the specified field.
keywords: isfield,Basic Operations,基本操作
businessId: Script-Commands_isfield
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isfield

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Examines the struct to see if it includes the specified field. 

**Syntax**
|Code| Function|
|:---|:---|
|`tf=isfield(S,field_name)`| Examines struct *S* to see if it includes the field specified by *field_name*. Output *tf* is set to logical 1 (true) if *S* contains the field, or logical 0 (false) if not. If *S* is not a struct, `isfield` returns false.|

**Example**

``` msf
s=struct(a=2,b=3)
            
isfield(s,'a')  # returns 1 when contains the element
            
isfield(s,'a2') # returns 0 when not contains
            
isfield(2,'a')  # return 0 when first argument is not a struct
      
```

Result:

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
