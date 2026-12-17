---
title: get
description: 介绍数据获取中 `get` 命令的用途、语法和示例。
keywords: get,Getting Data,数据获取
businessId: Script-Commands_get
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# get

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Gets the specific property value from selected object. 

**Syntax**
|Code|Function|
|:---|:---|
|`get`|Lists all the properties that can be gained from the selected object.|
|`get('property_name');`|Gets the value of the property named *'property_name'* from the selected object. |
|`get('property_name', k);`|Gets the value of the property named *'property_name'*  from the *k* th selected object when multiple objects are selected. The objects are ordered by their location in object tree. The uppermost selected object is given the index 1, and the index numbers increase as you go down the tree. |

**Example**

Add a new rectangle structure and rename it. Then select it and list all its properties that can be gained.
```msf
addrect;                       # add a rectangle structure
set('name', 'new_rectangle');  # rename

select('new_rectangle');
get                            # list all the properties that can be gained 
get('type')                    # new_rectangle's type: Rectangle
```

Result:
```msf
val =
first rotation                 
first rotation axis            
index                          
material                       
mesh order                     
name                           
opacity                        
override default transparency  
override mesh order            
second rotation                
second rotation axis           
third rotation                 
third rotation axis            
use relative coordinate        
x                              
x max                          
x min                          
x pos                          
x span                         
y                              
y max                          
y min                          
y pos                          
y span                         
z                              
z max                          
z min                          
z pos                          
z span

```

Get x pos (m) of new_rectangle:
```msf
select('new_rectangle');
x_pos = get('x pos')        # get x pos (m) of new_rectangle
```

Result:
```msf
x_pos=
        0
```

**See also**
[`select`](../setting-objects/select-zh.md), [`addrect`](../setting-objects/addrect-zh.md), [`set`](../setting-objects/set-zh.md)

## Return the properties of each object

The properties that `get` returns for every object type and every INTERCONNECT element, including the variants that depend on the solver dimension and on element options, are listed on the [Object Properties List](../object-properties-list-zh.md) page. `set` accepts the same names.
