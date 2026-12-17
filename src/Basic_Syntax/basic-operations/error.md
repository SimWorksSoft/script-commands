---
title: error
description: Error handling/ reporting.
keywords: error,Basic Operations,基本操作
businessId: Script-Commands_error
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# error

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Error handling/ reporting.

The `error` function allows user-functions to jump back to the prompt when some sort of error has occurred. The nature of the error is up to the user. When an error is detected the user simply calls `error()`. If no argument is supplied, `error()` will print the default message. Otherwise, `error` prints the string supplied as an argument, and jumps back to the prompt.

Jumping 'back to the prompt' means execution of the current loop or function is terminated immediately and execution of any prompt-level statements is performed.

**Syntax**
|Code|Function|
|:---|:---|
|`out = error( );`|Prints the default message and allows user-functions to jump back to the prompt.|
|`out = error( 'STRING' );`|Prints the string  *'STRING'* supplied as an argument, and allows user-functions to jump back to the prompt.|
