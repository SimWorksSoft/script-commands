---
title: loaddatafile
description: Loads MaxCloud Data ( .mdf data) into workspace.
keywords: loaddatafile,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loaddatafile
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loaddatafile

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Loads MaxCloud Data ( .mdf data) into workspace.

**Syntax**
|Code| Function |
|:---|:---|
|`loaddatafile('file_path');`|Loads the data of the specified .mdf file to the workspace.|
|`loaddatafile('file_path', var);`| Loads the data in the specified .mdf file into defined variable *var* . If *var* is a struct variable, it will be attached to *var* , otherwise *var* will be assigned as a struct variable.|

**Example**  
```msf
# The data in data.mdf will be loaded into workspace.
loaddatafile('data.mdf');
 
var = struct();
# The data in data.mdf will be packaged into a struct variable and assigned to var.
loaddatafile('data.mdf',var);
```
