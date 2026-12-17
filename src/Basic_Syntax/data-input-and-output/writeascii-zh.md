---
title: writeascii
description: 介绍数据的导入和导出中 `writeascii` 命令的用途、语法和示例。
keywords: writeascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_writeascii
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# writeascii

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Writes object(s) to file in ASCII format.

The `writeascii` function takes at least two arguments. The 1st argument is the string that identifies the file to write to. The file is opened with write permission, destroying any pre-existing contents. The file is left open so that subsequent writes will append to the file, and not destroy the contents.

The arguments after the file name are the objects that will be written. 

**Syntax**
|Code| Function |
|:---|:---|
|`out = writeascii( FILENAME , A , b , ... )`|Writes object(s) to file in ASCII format.|

**Example**
```msf
writeascii( 'filename', a , b , c );
```
The above code will open the file named filename in write mode, and write the contents of the variables a, b, and c.

**See also** 
[`fclose`](fclose-zh.md), [`fread`](fread-zh.md), [`readascii`](readascii-zh.md)
