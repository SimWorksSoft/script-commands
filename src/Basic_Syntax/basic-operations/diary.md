---
title: diary
description: Logs commands (program statements) to a file.
keywords: diary,Basic Operations,基本操作
businessId: Script-Commands_diary
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# diary

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Logs commands (program statements) to a file.

The `diary` function echoes all input commands and output to a diary file. If 'file_name' is not specified, then a file named *DIARY* is opened.

The `diary`, used without any arguments, will turn on statement logging, or turn off statement logging if a diary file is already open.

**Syntax**
|Code|Function|
|:---|:---|
|`out = diary( );`|Echoes all input commands and output to a diary file. |
|`out = diary( 'file_name' );`|Echoes all input commands and output to the diary file named *'file_name'*. If 'file_name' is not specified, then a file named DIARY is opened. |
