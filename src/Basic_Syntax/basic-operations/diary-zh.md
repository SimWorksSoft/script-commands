---
title: diary
description: 介绍基本操作中 `diary` 命令的用途、语法和示例。
keywords: diary,Basic Operations,基本操作
businessId: Script-Commands_diary
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# diary

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将命令（程序语句）记录到文件中。

`diary` 函数会将所有输入命令和输出回显到日志文件中。如果未指定 `'file_name'`，则会打开名为 *DIARY* 的文件。

不带任何参数调用 `diary` 时，如果尚未打开日志文件，则会开启语句记录；如果日志文件已经打开，则会关闭语句记录。

**语法**
|代码|功能|
|:---|:---|
|`out = diary( );`|将所有输入命令和输出回显到日志文件中。|
|`out = diary( 'file_name' );`|将所有输入命令和输出回显到名为 *'file_name'* 的日志文件中。如果未指定 `'file_name'`，则会打开名为 DIARY 的文件。|
