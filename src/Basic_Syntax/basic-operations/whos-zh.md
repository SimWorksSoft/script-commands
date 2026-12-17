---
title: whos
description: 介绍基本操作中 `whos` 命令的用途、语法和示例。
keywords: whos,Basic Operations,基本操作
businessId: Script-Commands_whos
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# whos

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Prints a description of the variables in a struct.

**Syntax**
|Code|Function|
|:---|:---|
|`whos( S )`|Prints a description of the variables in a struct *S*. The `whos` function prints a tabular listing (to stdout) of the contents of the struct, or symbol-table *S*. Information on functions is not output. If no argument is provided `whos` prints out information from the global-symbol table.|

**See also** 
[`sizeof`](../basic-maths/sizeof-zh.md), [`who`](who-zh.md), [`what`](what-zh.md)
