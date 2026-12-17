---
title: eval
description: Evaluates expressions. The eval function evaluates the statement contained in the string argument 'S'. eval returns the result of the statement in 'S'. eval...
keywords: eval,Basic Operations,基本操作
businessId: Script-Commands_eval
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# eval

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
