---
title: fseek
description: 介绍基本操作中 `fseek` 命令的用途、语法和示例。
keywords: fseek,Basic Operations,基本操作
businessId: Script-Commands_fseek
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# fseek

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
重新定位文件流的位置。

**语法**
|代码| 功能|
|:---|:---|
|`out = fseek ('file_name', offset )`|设置名为 `'file_name'` 的文件中的当前位置，后续读取操作将从新位置开始访问数据。新位置是相对于文件开头偏移指定字符数后的位置。*offset* 表示偏移的字符数。|
|`out = fseek('file_name', offset, origin)`|设置名为 `'file_name'` 的文件中的当前位置，后续读取操作将从新位置开始访问数据。新位置是相对于基准位置 *origin* 偏移指定字符数后的位置。*offset* 表示偏移的字符数。|

*origin* 可取以下值：
- `'SEEK_SET'` 文件开头（默认）
- `'SEEK_CUR'` 当前位置
- `'SEEK_END'` 文件末尾

**另见**
[`fread`](../data-input-and-output/fread-zh.md), [`fopen`](../data-input-and-output/fopen-zh.md), [`fclose`](../data-input-and-output/fclose-zh.md)
