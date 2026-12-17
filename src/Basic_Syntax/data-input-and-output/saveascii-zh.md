---
title: saveascii
description: 介绍数据的导入和导出中 `saveascii` 命令的用途、语法和示例。
keywords: saveascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_saveascii
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# saveascii

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Saves data to .mdfascii (MaxCloud Data File by Ascii) file.

**Syntax**
|Code| Function |
|:---|:---|
|`saveascii('file_path');`|Saves all current variables to the specified .mdfascii file. If it is not an absolute path, the current path is the work path.|
|`saveascii('file_path', var1, var2, ... );`|Saves the specified variables to the .mdfascii file.|

**Example**  
```msf
b=[1,2];
jh=[3,4;5,7];
saveascii('data',b,jh);
```
The .mdfascii file data.mdfascii will be saved in the work path.

**See also**
[`loadascii`](loadascii-zh.md)
