---
title: readascii
description: 介绍数据的导入和导出中 `readascii` 命令的用途、语法和示例。
keywords: readascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_readascii
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# readascii

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
`readascii` 读取由 FILENAME 指定的文件。文件以只读方式打开，并读取其中的全部内容。文件中的实体将被加载到全局符号表中，覆盖任何已存在的同名实体。完成后关闭文件。

**语法**
|代码|功能|
|:---|:---|
|`out = readascii( FILENAME )`|从名为 *FILENAME* 的文件中读取 ASCII 数据。|
|`out = readascii( FILENAME, X )`|从名为 *FILENAME* 的文件中读取 ASCII 数据并存入结构体变量 *X*。|

**示例**
从名为 *bunch_of_data_in_a_file* 的文件中读取 ASCII 数据。
```msf
readascii ('bunch_of_data_in_a_file');    
```

该函数的第二种形式允许将文件中的数据读入结构体变量 X 中，全局符号表保持不变（除了变量 X）。

```msf
 readascii ('bunch_of_data', X); 
```       
文件 bunch_of_data 中的内容将被读取并存储在结构体变量 X 中。除了创建/修改变量 X 之外，全局符号表不会发生任何变化。

**另见**
[`fclose`](fclose-zh.md), [`getline`](../basic-operations/getline-zh.md), [`fread`](fread-zh.md), [`readm`](readm-zh.md), [`writem`](writem-zh.md), [`writeascii`](writeascii-zh.md)
