---
title: loadmatlabmatfile
description: Loads the data in the designated .mat file into workspace.
keywords: loadmatlabmatfile,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadmatlabmatfile
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadmatlabmatfile

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Loads the data in the designated .mat file into workspace.

**Syntax**
|Code| Function |
|:---|:---|
|`loadmatlabmatfile('file_path');`|Loads all the data in designated .mat file  into workspace. |
|`loadmatlabmatfile('file_path', var);`|Loads the data in designated .mat  file  into variable *var* . If *var* is a struct variable, it will be attached to *var*, otherwise *var* will be assigned as a struct variable.|

**Example**  
```msf
# The data in data.mat will be loaded into workspace.
loadmatlabmatfile('data.mat');
 
# The data in data.mat will be packaged into a struct variable and assigned to var.
var = struct();
loadmatlabmatfile('data.mat', var);
 
```
