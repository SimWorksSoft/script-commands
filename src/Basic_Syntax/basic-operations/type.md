---
title: type
description: Returns the type of an object.
keywords: type,Basic Operations,基本操作
businessId: Script-Commands_type
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# type

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the type of an object.

**Syntax**
|Code| Function|
|:---|:---|
|`out = type ( A )`|Returns a string that describes the type of elements contained in object A. The valid types for an object vary according to the class of the object. For example, the valid types of a matrix are *real, complex* , and *string* which are determined by the elements it contains. If the input object is a struct having a field named *type* , then the `type` function will report the contents of that member.|
|`A.type`|The type of elements contained in object can also be determined by using the type member reference. |

**Example**
```msf
mat_real = [1, 2, 3];
mat_complex = [1+2i, 3+4i];
st = struct('x': 0, 'type': 'This is the type information.');

mat_real.type

mat_complex.type

st.type

```

Result:
```msf
val =
real  
val =
complex  
val =
This is the type information.   
```

**See also**
[`class`](class.md), [`show`](show.md)
