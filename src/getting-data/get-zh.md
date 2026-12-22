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
**描述**
获取选中对象的指定属性值。

**语法**
|代码|功能|
|:---|:---|
|`get`|列出可从选中对象获取的所有属性。|
|`get('property_name');`|从选中对象获取名为 *'property_name'* 的属性值。|
|`get('property_name', k);`|当选中多个对象时，从第 *k* 个选中对象获取名为 *'property_name'* 的属性值。对象按其在对象树中的位置排序，最上方的选中对象索引为 1，沿对象树向下索引依次递增。|

**示例**

添加一个新的矩形结构并重命名，然后选中它并列出所有可获取的属性。
```msf
addrect;                       # add a rectangle structure
set('name', 'new_rectangle');  # rename

select('new_rectangle');
get                            # list all the properties that can be gained
get('type')                    # new_rectangle's type: Rectangle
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

获取 new_rectangle 的 x pos (m)：
```msf
select('new_rectangle');
x_pos = get('x pos')        # get x pos (m) of new_rectangle
```

结果：
```msf
x_pos=
        0
```

**另见**
[`select`](../setting-objects/select-zh.md), [`addrect`](../setting-objects/addrect-zh.md), [`set`](../setting-objects/set-zh.md)

## 返回各对象的属性

`get` 针对每种对象类型及每个 INTERCONNECT 元件返回的属性（包括取决于求解器维度和元件选项的变体），均列于[对象属性列表](../object-properties-list-zh.md)页面。`set` 接受相同的属性名称。
