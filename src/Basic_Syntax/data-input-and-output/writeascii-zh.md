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
**描述**
以 ASCII 格式将一个或多个对象写入文件。

`writeascii` 函数至少接受两个参数。第 1 个参数是用于标识目标写入文件的字符串。文件以写入权限打开，原有内容将被清除。文件在写入后保持打开状态，因此后续写入将追加到文件末尾，而不会清除已有内容。

文件名之后的参数为要写入的对象。

**语法**
|代码| 功能 |
|:---|:---|
|`out = writeascii( FILENAME , A , b , ... )`|以 ASCII 格式将一个或多个对象写入文件。|

**示例**
```msf
writeascii( 'filename', a , b , c );
```
上述代码将以写入模式打开名为 filename 的文件，并写入变量 a、b 和 c 的内容。

**另见** 
[`fclose`](fclose-zh.md), [`fread`](fread-zh.md), [`readascii`](readascii-zh.md)
