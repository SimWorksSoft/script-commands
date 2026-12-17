---
title: loadascii
description: 介绍数据的导入和导出中 `loadascii` 命令的用途、语法和示例。
keywords: loadascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadascii
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadascii

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`saveascii`](saveascii-zh.md)
