---
title: select
description: Selects the target object.
keywords: select,Setting Objects,对象设置
businessId: Script-Commands_select
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# select

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`selectall`](selectall.md), [`selectpartial`](selectpartial.md)
