---
title: addmaterial
description: 介绍对象设置中 `addmaterial` 命令的用途、语法和示例。
keywords: addmaterial,Setting Objects,对象设置
businessId: Script-Commands_addmaterial
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addmaterial

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**
向项目材料库中添加一种新材料。

**语法**

|代码|功能|
|:---|:------|
|`addmaterial`|列出所有可用的材料模型。|
|`addmaterial('model_name', 'material_name');`|按指定的名称和材料模型向项目材料库中添加一种新材料。如果添加成功，该函数返回 1，否则返回 0。|

**示例**
列出所有可用的材料模型，然后向项目材料库中添加一种名为 'new_dielc' 的介电材料。

```msf
# list all material models available
addmaterial 

# add dielectric material 'new_dielc' 
addmaterial('dielectric', 'new_dielc'); 

```
结果（所有可用的材料模型）：
```msf
val =
dielectric                 
nk                         
conductive                 
sampled data               
drude                      
lorentz                    
debye                      
graphene                   
chi2 nonlinear             
chi3 raman/kerr nonlinear  
pec                        
conductive 2d              
sampled 2d data
```

**另见**
[`setmaterial`](setmaterial-zh.md), [`getmaterial`](getmaterial-zh.md)
