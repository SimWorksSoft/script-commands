---
title: loadascii
description: Loads data in specified .mdfascii file into workspace.
keywords: loadascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadascii
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadascii

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Loads data in specified .mdfascii file into workspace.

**Syntax**
|Code|Function|
|:---|:---|
|`loadascii('file_path');`|Loads data in specified .mdfascii file into workspace. |
|`loadascii('file_path', var);`| Loads data in specified .mdfascii file into defined variable *var*. If *var* is a struct variable, it will be attached to *var*, otherwise *var* will be assigned as a struct variable. |

**Example**  
```msf
# The data in data.mdfascii will be loaded into workspace.
loadascii('data.mdfascii');
 
# The data in data.mdfascii will be packaged into a struct variable and assigned to var.
var = struct();
loadascii('data.mdfascii',var);
```
**See also**
[`saveascii`](saveascii.md)
