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
**描述**
获取指定名称对象的特定属性值。

**语法**
|代码|功能|
|:---|:---|
|`getnamed('obj_name')`|列出可从名为 *'obj_name'* 的对象获取的所有属性。|
|`getnamed('obj_name', 'prop_name');`|从名为 *'obj_name'* 的对象获取属性 *'prop_name'* 的值。|

**示例**
示例 1：

在当前仿真项目中添加一个矩形，并列出可从该矩形获取的所有属性名称。

```msf
addrect;
set('name', 'new_rectangle');

getnamed('new_rectangle')

```

结果：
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

示例 2：
```msf
addrect;
set('name', 'new_rectangle');

getnamed('new_rectangle', 'x')    # get x pos (m) of new_rectangle
```

结果：
```msf
val =
             0
```

**另见**
[`get`](get-zh.md)
