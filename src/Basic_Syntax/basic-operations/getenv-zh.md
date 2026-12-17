---
title: getenv
description: 介绍基本操作中 `getenv` 命令的用途、语法和示例。
keywords: getenv,Basic Operations,基本操作
businessId: Script-Commands_getenv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# getenv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Searches the current environment for a variable with name NAME. 

**Syntax**
|Code|Function|
|:---|:---|
|`out = getenv ( NAME )`|Gets an environment variable. The value of the environment variable is returned as a string.|

*Note:*
Exactly how `getenv` behaves depends upon the underlying operating system implementation. On UNIX system `getenv` will return a `NULL` string if the environment variable does not exist.

**See also**
[`putenv`](putenv-zh.md)
