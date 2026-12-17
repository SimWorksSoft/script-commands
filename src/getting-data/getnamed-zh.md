---
title: getnamed
description: 介绍数据获取中 `getnamed` 命令的用途、语法和示例。
keywords: getnamed,Getting Data,数据获取
businessId: Script-Commands_getnamed
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getnamed

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Gets the specific property value from named object.

**Syntax**
|Code|	Function|
|:---|:---|
|`getnamed('obj_name')`|Lists all the properties that can be gained from the object named *'obj_name'* . |
|`getnamed('obj_name', 'prop_name');`|Gets the value of property *'prop_name'* from the object named *'obj_name'* . |

**Example**
Example 1:

Add a rectangle in current simulation project and list all the names of properties that can be gained from it.

```msf
addrect;
set('name', 'new_rectangle');

getnamed('new_rectangle')

```

Result :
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

Example 2:
```msf
addrect;
set('name', 'new_rectangle');

getnamed('new_rectangle', 'x')    # get x pos (m) of new_rectangle
```

Result :
```msf
val =
             0
```

**See also**
[`get`](get-zh.md)
