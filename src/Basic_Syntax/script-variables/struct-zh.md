---
title: struct
description: 介绍变量和常量中 `struct` 命令的用途、语法和示例。
keywords: struct,Script Variables,变量和常量
businessId: Script-Commands_struct
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# struct

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
`struct` 使用字段-值对将相关数据组织在一起。

**语法**
|代码|功能|
|:---|:---|
|`st= struct();`|创建一个空结构体。|
|`st = struct('field_name_1' : value_1, ... , 'field_name_n' : value_n);`|创建一个包含 n 个字段的结构体。第 n 个字段名为 *'field_name_n'*，其值为 *value_n*。|
|`st = struct('field_name_1' : value_1; ... ; 'field_name_n' : value_n);`|创建一个包含 n 个字段的结构体。第 n 个字段名为 *'field_name_n'*，其值为 *value_n*。|
|`st = struct('field_name_1' , value_1 , ... , 'field_name_n' : value_n);`|创建一个包含 n 个字段的结构体。第 n 个字段名为 *'field_name_n'*，其值为 *value_n*。|
|`st = struct(field_name_1 = value_1, ... , field_name_n = value_n);`|创建一个包含 n 个字段的结构体。第 n 个字段名为 *'field_name_n'*，其值为 *value_n*。|
|`st = struct(field_name_1 = value_1; ... ; field_name_n = value_n);`|创建一个包含 n 个字段的结构体。第 n 个字段名为 *'field_name_n'*，其值为 *value_n*。|
|`v = struct_name.['field_name'];`|获取名为 *'struct_name'* 的结构体中字段 *'field_name'* 的值。|
|`v = struct_name.('field_name');`|获取名为 *'struct_name'* 的结构体中字段 *'field_name'* 的值。|
|`v = struct_name.field_name;`|获取名为 *'struct_name'* 的结构体中字段 *'field_name'* 的值。|
|`struct_name.['field_name'] = new_value;`|将字段 *field_name* 的值更改为 *new_value*。|
|`struct_name.('field_name') = new_value;`|将字段 *field_name* 的值更改为 *new_value*。|
|`struct_name.field_name = new_value`|将字段 *field_name* 的值更改为 *new_value*。|

**示例**
```msf
E = struct('name' : 'E_struct' ; Ex = 1 ; Ey = 0, Ez = 0);

printf("E.name = '%s' \n" , E.name);
printf("E.['Ex'] = %f", E.['Ex']);

```

结果：
```msf
E.name = 'E_struct' 
E.['Ex'] = 1.000000
```

**另见**
[`matrix`](matrix-zh.md), [`cell`](cell-zh.md)
