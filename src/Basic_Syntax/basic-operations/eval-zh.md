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
**Description**
Evaluates expressions.
The `eval` function evaluates the statement contained in the string argument 'S'. `eval` returns the result of the statement in 'S'. `eval` can be used within functions and can distinguish local and argument variables from global.

**Syntax**
|Code|Function|
|:---|:---|
|`out = eval( 'S' );`|Evaluates expressions *'S'*.|

**Example**
```msf
eval('printf("Hello!")');
```
Result:

```msf
Hello!
```
