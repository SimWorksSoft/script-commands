---
title: select
description: 介绍对象设置中 `select` 命令的用途、语法和示例。
keywords: select,Setting Objects,对象设置
businessId: Script-Commands_select
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# select

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Selects the target object. 

**Syntax**
|Code	|Function|
|:---|:---|
|`select('object_name');`|Selects the target object named *'object_name'* .|
|`select('param1','param2');`|The valid values of *param1* are limited to two options: *name* or *type*. When *param1* is omitted, it defaults to *name*. "*param1* = *type*" is designed to manipulate multiple objects in one selection according to the objects' type. The values of *param2* depend on *param1*, as detailed below:|

- If *param1* is set to *name*, *param2* can be:
    - object_name (e.g., a direct name of the target object)
    - solver_name::object_name (e.g., combining a solver's name and the object's name, separated by "\:\:")
    - group_name::object_name (e.g., combining a group's name and the object's name, separated by "\:\:")
- If *param1* is set to *type*, *param2* can be:
    - object_type (e.g., a direct type of the target object)
    - solver_type::object_type (e.g., combining a solver's type and the object's type, separated by "\:\:")
    - group_type::object_name (e.g., combining a group's type and the object's name, separated by "\:\:")

**Example1**
Select the target object named *'Index_Monitor'*  in FDTD solver.
```msf
# add FDTD and index monitor 
addfdtd;

addindexmonitor;
set('name', 'Index_Monitor');

select('FDTD::Index_Monitor');

```

**Example2**
Create two objects and put them in a group.
```msf
deleteall;
addfdtd;      #name: FDTD, type: FDTD
adddipole;    #name: Dipole, type: Dipole
adddipole;    #name: Dipole_1, type: Dipole

select('type','FDTD::Dipole');
addtogroup('Dipole_Group');   #two dipoles will be moved in one selection.
```

**See also**
[`selectall`](selectall-zh.md), [`selectpartial`](selectpartial-zh.md)
