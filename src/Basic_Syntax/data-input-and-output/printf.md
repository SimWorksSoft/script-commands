---
title: printf
description: This printf function is a limited implementation of the C-language printf(), and does not support all C-language data types.
keywords: printf,Data Input and Output,数据的导入和导出
businessId: Script-Commands_printf
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# printf

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
This `printf` function is a limited implementation of the C-language `printf()`, and does not support all C-language data types.

**Syntax**
|Code| Function |
|:---|:---|
|`out = printf ( formatstring , VARi ... )`|Formatted printing.|

The meanings of the input parameters are as follows:
- formatstring
This parameter must be a valid `printf` format string.
- VARi
VARi are any number of constants or variables that match the format string. `printf` cannot print out vector, matrix, or struct objects as a whole. Valid print objects are strings, constants, and scalars.

**Example**

The following shows how one might print out the annotated contents of a matrix.
```msf
a = rand(2,3);
a_size = size(a);

for(i = 1 : a_size(1))
 
  for(j = 1 : a_size(2))
  
    printf("a[%i;%i] = %f\n", i, j, a[i,j]);
  end
end
```
Result:
```msf
a[1;1] = 0.110975
a[1;2] = 0.773031
a[1;3] = 0.131552
a[2;1] = 0.699178
a[2;2] = 0.956544
a[2;3] = 0.228156

```     
However, it would be more efficient to use:
```msf
print(a);
```

**See also**
[`fprintf`](fprintf.md), [`sprintf`](sprintf.md), [`write`](write.md), [`fread`](fread.md)
