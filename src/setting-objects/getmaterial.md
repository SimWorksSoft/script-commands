---
title: getmaterial
description: Returns desired property of designated material.
keywords: getmaterial,Setting Objects,对象设置
businessId: Script-Commands_getmaterial
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getmaterial

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns desired property of designated material. 

**Syntax**
|Code|Function|
|:---|:------|
|`getmaterial`|Lists all the materials in the current material library.|
|`getmaterial('material_name')`|Lists all property names of the specific material that can be gained.|
|`mtprop = getmaterial('mt_name', 'p_name');`|Returns the property *'p_name'* of the material *'mt_name'*. The returned variable is either a matrix or a string, depending on the property in the query.|

**Examples**
- List all properties available of a material

  ```msf
  # add new graphene material 
  output=addmaterial('graphene', 'new_graphene');

  # list all property names that can be gained
  getmaterial('new_graphene')  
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

- This example shows how to get property in the form of string.  
  Add a graphene material named 'new_graphene' and get the value of property 'type '.
  ```msf
  # add new material
  output=addmaterial('graphene', 'new_graphene');

  # get the value of property 'type'
  gra_tp=getmaterial('new_graphene', 'type');
  ```

  Result:
  ```msf
  gra_tp =
          'Graphene'  
  ```

- Sampled material: This example shows how to get sampled data (matrix) of a sampled material.

  The returned sampled data (matrix) has 2 or 4 columns:
  - For isotropic sampled materials, the shape of the **sampled data matrix** is n * 2: the first column is lambda(m), the second column is complex permittivity epsr.
  - For anisotropic sampled materials, the shape of the **sampled data matrix** is n * 4: the first column is lambda(m), the next three columns are epsr_xx, epsr_yy, epsr_zz.

  ```msf
  Ag_sd=getmaterial('Ag (Silver) - CRC', 'sampled data');   # get sampled data 
  ```

**See also** 
[`addmaterial`](addmaterial.md), [`setmaterial`](setmaterial.md)
