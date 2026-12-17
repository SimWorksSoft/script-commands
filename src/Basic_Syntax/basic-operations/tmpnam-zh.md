---
title: tmpnam
description: 介绍基本操作中 `tmpnam` 命令的用途、语法和示例。
keywords: tmpnam,Basic Operations,基本操作
businessId: Script-Commands_tmpnam
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# tmpnam

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Generates temporary file name.

**Syntax**
|Code| Function|
|:---|:---|
|`out = tmpnam( )`|Returns a string that is not the name of an existing file. `tmpnam` generates a different name each time it is called. |

**See also**
[`fopen`](../data-input-and-output/fopen-zh.md), [`fclose`](../data-input-and-output/fclose-zh.md), [`fread`](../data-input-and-output/fread-zh.md), [`write`](../data-input-and-output/write-zh.md), [`fprintf`](../data-input-and-output/fprintf-zh.md)
