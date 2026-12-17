---
title: rmfield
description: Removes the specified field of designated struct.
keywords: rmfield,Script Variables,变量和常量
businessId: Script-Commands_rmfield
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# rmfield

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**
Removes the specified field of designated struct.

Removes the specific fields from struct.

**Syntax**
|Code|Function|
|:---|:---|
|`rmfield('struct_name', 'field_name');`|Removes the specified field of designated struct.|
|`rmfield(s,field)`|  Removes the specified field or fields from structure array s. Specify multiple fields using a cell array of character vectors or a string array. |

**Example**
```msf
st = struct('var1':1, 'var2':2) # create a struct

rmfield(st, 'var1')

```

Result :
```msf
st =
  struct with fields:
    var1: 1
    var2: 2
val =
  struct with fields:
    var2: 2

```

Remove the defined fields.
```msf
s=struct(a=3,b=5,c=5,d=6)
          
s=rmfield(s,['a','b']) # This can also be written as "s=rmfield(s,{'a','b'})" .
           
s    
```
Result:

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

**See also**
[`struct`](struct.md)
