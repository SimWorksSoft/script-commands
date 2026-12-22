---
title: putenv
description: 介绍基本操作中 `putenv` 命令的用途、语法和示例。
keywords: putenv,Basic Operations,基本操作
businessId: Script-Commands_putenv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# putenv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
修改或添加环境变量。

`putenv` 接受一个如下格式的单个字符串参数：

`'NAME=VALUE'`

`putenv` 通过修改已有变量或创建新变量，将环境变量 NAME 的值设为 VALUE。

`putenv` 的具体行为取决于底层操作系统的实现。

在大多数 Unix 系统上，如果发生错误，`putenv` 将返回非零值，否则返回零。

**语法**
|代码| 功能|
|:---|:---|
|`out = putenv ( 'NAME=VALUE' )`|修改或添加环境变量。|

**另见**
[`getenv`](getenv-zh.md)
