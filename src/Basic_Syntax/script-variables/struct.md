---
title: struct
description: struct uses filed-value pairs to group related data.
keywords: struct,Script Variables,变量和常量
businessId: Script-Commands_struct
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# struct

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
`struct` uses filed-value pairs to group related data.

**Syntax**
|Code|Function|
|:---|:---|
|`st= struct();`|Creates an empty struct.|
|`st = struct('field_name_1' : value_1, ... , 'field_name_n' : value_n);`|Creates a struct having n fields. The nth field is named *'field_name_n'* and its value is *value_n*.|
|`st = struct('field_name_1' : value_1; ... ; 'field_name_n' : value_n);`|Creates a struct having n fields. The nth field is named *'field_name_n'* and its value is *value_n*.|
|`st = struct('field_name_1' , value_1 , ... , 'field_name_n' : value_n);`|Creates a struct having n fields. The nth field is named *'field_name_n'* and its value is *value_n*.|
|`st = struct(field_name_1 = value_1, ... , field_name_n = value_n);`|Creates a struct having n fields. The nth field is named *'field_name_n'* and its value is *value_n*.|
|`st = struct(field_name_1 = value_1; ... ; field_name_n = value_n);`|Creates a struct having n fields. The nth field is named *'field_name_n'* and its value is *value_n*.|
|`v = struct_name.['field_name'];`|Gets the value of field named *'field_name'* in struct named  *'struct_name'*.|
|`v = struct_name.('field_name');`|Gets the value of field named *'field_name'* in struct named  *'struct_name'*.|
|`v = struct_name.field_name;`|Gets the value of field named *'field_name'* in struct named *'struct_name'*.|
|`struct_name.['field_name'] = new_value;`|Changes the value of the field named  *field_name* to *new_value*.|
|`struct_name.('field_name') = new_value;`|Changes the value of the  field named *field_name* to *new_value*.|
|`struct_name.field_name = new_value`|Changes the value of the field named *field_name* to *new_value*.|

**Example**
```msf
E = struct('name' : 'E_struct' ; Ex = 1 ; Ey = 0, Ez = 0);

printf("E.name = '%s' \n" , E.name);
printf("E.['Ex'] = %f", E.['Ex']);

```

Result :
```msf
E.name = 'E_struct' 
E.['Ex'] = 1.000000
```

**See also**
[`matrix`](matrix.md), [`cell`](cell.md)
