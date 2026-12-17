---
title: addmaterial
description: Adds a new material to the project material library.
keywords: addmaterial,Setting Objects,对象设置
businessId: Script-Commands_addmaterial
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addmaterial

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Adds a new material to the project material library.

**Syntax**

|Code|Function|
|:---|:------|
|`addmaterial`|Lists all the available material models.|
|`addmaterial('model_name', 'material_name');`|Adds a new material into project material library by the designated name and material model. If added successfully, the function returns 1, otherwise returns 0.|

**Example**
List all material models available. Then, add a dielectric material named 'new_dielc' into the project material library.

```msf
# list all material models available
addmaterial 

# add dielectric material 'new_dielc' 
addmaterial('dielectric', 'new_dielc'); 

```
Result(all material models available):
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

**See also**
[`setmaterial`](setmaterial.md), [`getmaterial`](getmaterial.md)
