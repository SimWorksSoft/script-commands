---
title: getmaterial
description: 介绍对象设置中 `getmaterial` 命令的用途、语法和示例。
keywords: getmaterial,Setting Objects,对象设置
businessId: Script-Commands_getmaterial
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getmaterial

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
返回指定材料的所需属性。

**语法**
|代码|功能|
|:---|:------|
|`getmaterial`|列出当前材料库中的所有材料。|
|`getmaterial('material_name')`|列出指定材料所有可获取的属性名称。|
|`mtprop=getmaterial('mt_name', 'p_name');`|返回材料 *'mt_name'* 的属性 *'p_name'*。返回变量为矩阵或字符串，具体取决于所查询的属性。|

**示例**
- 列出某种材料的所有可用属性

  ```msf
  # add new graphene material 
  output=addmaterial('graphene', 'new_graphene');

  # list all property names that can be gained
  getmaterial('new_graphene')  
  ```
  结果：
  ```msf
  val =
  name                     
  color                    
  type                     
  tolerance type           
  tolerance                
  max coefficients         
  improve fdtd stability   
  imaginary weight         
  pso user defined         
  pso ratio                
  pso max generations      
  pso generation size      
  scattering rate (eV)     
  chemical potential (eV)  
  temperature (K)          
  conductivity scaling 
  ```

- 以下示例展示如何以字符串形式获取属性。
  添加一个名为 'new_graphene' 的石墨烯材料并获取属性 'type' 的值。
  ```msf
  # add new material
  output=addmaterial('graphene', 'new_graphene');

  # get the value of property 'type'
  gra_tp=getmaterial('new_graphene', 'type');
  ```

  结果：
  ```msf
  gra_tp =
          'Graphene'  
  ```

- 采样材料：以下示例展示如何获取采样材料的采样数据（矩阵）。

  返回的采样数据（矩阵）包含 2 列或 4 列：
  - 对于各向同性采样材料，**采样数据矩阵**的形状为 n * 2：第 1 列为波长 lambda（m），第 2 列为复介电常数 epsr。
  - 对于各向异性采样材料，**采样数据矩阵**的形状为 n * 4：第 1 列为波长 lambda（m），后 3 列分别为 epsr_xx、epsr_yy、epsr_zz。

  ```msf
  Ag_sd=getmaterial('Ag (Silver) - CRC', 'sampled data');   # get sampled data 
  ```

**另见**
[`addmaterial`](addmaterial-zh.md), [`setmaterial`](setmaterial-zh.md)
