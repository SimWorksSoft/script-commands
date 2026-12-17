---
title: putenv
description: Changes or adds an environment variable.
keywords: putenv,Basic Operations,基本操作
businessId: Script-Commands_putenv
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# putenv

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Changes or adds an environment variable.

`putenv` takes a single string argument of the form:

`'NAME=VALUE'`

`putenv` makes the value of the environment variable NAME equal to VALUE by altering an existing variable or creating a new one.

Exactly how `putenv` behaves depends upon the underlying operating system implementation.

On most Unix systems `putenv` will return non-zero if an error occurred, and zero otherwise.

**Syntax**
|Code| Function|
|:---|:---|
|`out = putenv ( 'NAME=VALUE' )`|Changes or adds an environment variable.|

**See also**
[`getenv`](getenv.md)
