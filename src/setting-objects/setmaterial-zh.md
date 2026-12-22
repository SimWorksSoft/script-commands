---
title: setmaterial
description: 介绍对象设置中 `setmaterial` 命令的用途、语法和示例。
keywords: setmaterial,Setting Objects,对象设置
businessId: Script-Commands_setmaterial
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setmaterial

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**
将指定材料的属性设置为期望的值。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `setmaterial` | 列出当前材料库中的所有材料。 |
| `setmaterial('material_name')` | 列出指定材料所有可修改的属性名称。 |
| `setmaterial('material_name', 'p_name', p_value);` | 将材料 *'material_name'* 的属性 *'p_name'* 设置为 *p_value*。参数 *p_value* 可以是矩阵或字符串，必须与该属性类型匹配。 |

**示例**

- 列出指定材料的所有属性

  ```msf
  # add new material
  output=addmaterial('graphene', 'new_graphene'); 

  # list all adjustable properties of material 'new_graphene'
  setmaterial('new_graphene') 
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
- 使用数值或字符串设置属性

  在项目材料库中添加一个名为 `'new_graphene'` 的石墨烯材料，然后将 `'scattering rate (eV)'` 属性设为 `0.00012` 并重命名该材料。
  ```msf
  output=addmaterial('graphene', 'new_graphene');               # add material

  setmaterial('new_graphene', 'scattering rate (eV)', 0.00012);  # set scattering rate (eV)
  setmaterial('new_graphene', 'name', 'graphene_material');      # rename the material 
  ```

- 使用矩阵设置采样材料属性

  本示例演示如何使用矩阵设置采样材料（sampled material）的材料属性。
  要设置采样材料的 `'sampled data'` 属性，需创建一个**采样数据矩阵（sampled data matrix）**来存储随波长 lambda（m）变化的介电常数数据。**采样数据矩阵**必须包含 2 列或 4 列：
  - 对于各向同性采样材料，`'sampled data'` 矩阵的形状为 `n * 2`：第 1 列为波长 lambda（m），第 2 列为复介电常数 `epsr`。
  - 对于各向异性采样材料，`'sampled data'` 矩阵的形状为 `n * 4`：第 1 列为波长 lambda（m），后 3 列分别为 `epsr_xx`、`epsr_yy`、`epsr_zz`。

  ```msf
  lam= linspace(1.5e-6, 0.5e-6, 50);                   # lambda(m) data            
  eps= 3.14+((1i*1e6)/(2*pi*c*eps0)).*lam;           # permittivity data
  sampled_data= [lam; eps].';                         # sampled data matrix 

  output= addmaterial('sampled data', 'sa_cond');     # add sampled  material 
  setmaterial('sa_cond', 'max coefficients', 5);       # set the number of coefficients   
  setmaterial('sa_cond', 'sampled data', sampled_data);# set property  'sampled data' by matrix 
  setmaterial('sa_cond', 'color', [0.1,0.8,0.6]);      # set property 'color' by matrix

  ```

**另见** 
[`addmaterial`](addmaterial-zh.md), [`getmaterial`](getmaterial-zh.md)
