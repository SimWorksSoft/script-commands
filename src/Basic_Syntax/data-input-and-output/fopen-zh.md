---
title: fopen
description: 介绍数据的导入和导出中 `fopen` 命令的用途、语法和示例。
keywords: fopen,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fopen
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fopen

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
打开指定的文件。

**语法**
|代码|功能|
|:---|:---|
|`file_id = fopen('file_path');`|根据指定路径打开文件。输出 *file_id* 是用于标识已打开文件的编号。|
|`file_id = fopen('file_path', 'access_type');`|根据指定的访问类型打开文件。输出 *file_id* 是用于标识已打开文件的编号。|

`fopen` 函数允许用户指定文件访问模式。支持的文件访问模式如下：

|访问类型字符串|说明|
|:---|:---|
|'r'|以只读方式打开文件。要打开的文件必须已存在。|
|'w'|打开现有文件或创建新文件用于写入。原有内容将被覆盖。|
|'a'|打开现有文件或创建新文件用于追加写入。新内容将写在原有内容之后。|
|'r+'|以读写方式打开文件，且文件必须已存在。原有内容将被覆盖。|
|'w+'|打开现有文件或创建新文件用于读写。原有内容将被覆盖。|
|'a+'|打开现有文件或创建新文件用于读取和追加写入。新内容将写在原有内容之后。|

**另见**
[`fclose`](fclose-zh.md)
