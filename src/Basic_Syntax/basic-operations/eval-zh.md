---
title: eval
description: 介绍基本操作中 `eval` 命令的用途、语法和示例。
keywords: eval,Basic Operations,基本操作
businessId: Script-Commands_eval
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# eval

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算表达式。
`eval` 函数会执行字符串参数 `'S'` 中包含的语句，并返回 `'S'` 中语句的执行结果。`eval` 可在函数内部使用，并且能够区分局部变量、参数变量与全局变量。

**语法**
|代码|功能|
|:---|:---|
|`out = eval( 'S' );`|计算表达式 *'S'*。|

**示例**
```msf
eval('printf("Hello!")');
```
结果：

```msf
Hello!
```
