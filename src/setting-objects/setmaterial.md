---
title: setmaterial
description: Sets property of the designated material to desired value.
keywords: setmaterial,Setting Objects,对象设置
businessId: Script-Commands_setmaterial
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setmaterial

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Sets property of the designated material to desired value. 

**Syntax**
|Code|Function|
|:---|:---|
|`setmaterial`|Lists all the materials in the current material library.|
|`setmaterial('material_name')`|Lists all the property names of specific material that can be modified.|
|`setmaterial('material_name', 'p_name', p_value);`|Sets the property *'p_name'* of the material *'material_name'*  to value *p_value*. The argument *p_value* can be a matrix or a string, which must match with the property.|

**Examples**

- List all properties of specific material.

  ```msf
  # add new material
  output=addmaterial('graphene', 'new_graphene'); 

  # list all adjustable properties of material 'new_graphene'
  setmaterial('new_graphene') 
  ```
  Result:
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
- Use number or string to set property

  Add a graphene material named 'new_graphene' into project material library. Then set the property 'scattering rate (eV) ' to 0.00012 and rename the material.
  ```msf
  output=addmaterial('graphene', 'new_graphene');               # add material

  setmaterial('new_graphene', 'scattering rate (eV)', 0.00012);  # set scattering rate (eV)
  setmaterial('new_graphene', 'name', 'graphene_material');      # rename the material 
  ```

- Use matrix to set property of sampled material

  This example shows how to use matrix to set material property of sampled material.
  To set property 'sampled data' of sampled material, we should create a **sampled data matrix** to store the permittivity data as function of lambda(m). The **sampled data matrix** must have 2 or 4 columns:
  - For isotropic sampled material, the shape of 'sampled data' matrix is n * 2: the first column is lambda(m), the second column is complex permittivity epsr.
  - For anisotropic sampled material, the shape of 'sampled data' matrix is n * 4: the first column is lambda(m), the next three columns are epsr_xx, epsr_yy, epsr_zz.

  ```msf
  lam= linspace(1.5e-6, 0.5e-6, 50);                   # lambda(m) data            
  eps= 3.14+((1i*1e6)/(2*pi*c*eps0)).*lam;           # permittivity data
  sampled_data= [lam; eps].';                         # sampled data matrix 

  output= addmaterial('sampled data', 'sa_cond');     # add sampled  material 
  setmaterial('sa_cond', 'max coefficients', 5);       # set the number of coefficients   
  setmaterial('sa_cond', 'sampled data', sampled_data);# set property  'sampled data' by matrix 
  setmaterial('sa_cond', 'color', [0.1,0.8,0.6]);      # set property 'color' by matrix

  ```

**See also** 
[`addmaterial`](addmaterial.md), [`getmaterial`](getmaterial.md)
