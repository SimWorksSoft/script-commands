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
**描述**
在当前环境中搜索名为 NAME 的变量。

**语法**
|代码|功能|
|:---|:---|
|`out = getenv ( NAME )`|获取环境变量。环境变量的值以字符串形式返回。|

*注意：*
`getenv` 的具体行为取决于底层操作系统的实现。在 UNIX 系统上，如果该环境变量不存在，`getenv` 将返回 `NULL` 字符串。

**另见**
[`putenv`](putenv-zh.md)
