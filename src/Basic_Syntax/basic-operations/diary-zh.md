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
**Description**
Logs commands (program statements) to a file.

The `diary` function echoes all input commands and output to a diary file. If 'file_name' is not specified, then a file named *DIARY* is opened.

The `diary`, used without any arguments, will turn on statement logging, or turn off statement logging if a diary file is already open.

**Syntax**
|Code|Function|
|:---|:---|
|`out = diary( );`|Echoes all input commands and output to a diary file. |
|`out = diary( 'file_name' );`|Echoes all input commands and output to the diary file named *'file_name'*. If 'file_name' is not specified, then a file named DIARY is opened. |
