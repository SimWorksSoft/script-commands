---
title: error
description: 介绍基本操作中 `error` 命令的用途、语法和示例。
keywords: error,Basic Operations,基本操作
businessId: Script-Commands_error
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# error

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
错误处理与报告。

`error` 函数允许用户函数在发生某种错误时跳回提示符。错误的性质由用户自行定义。当检测到错误时，用户只需调用 `error()`。如果未提供参数，`error()` 将打印默认消息；否则，`error` 将打印作为参数传入的字符串，并跳回提示符。

“跳回提示符”意味着立即终止当前循环或函数的执行，并继续执行提示符级别的语句。

**语法**
|代码|功能|
|:---|:---|
|`out = error( );`|打印默认消息，并允许用户函数跳回提示符。|
|`out = error( 'STRING' );`|打印作为参数传入的字符串 *'STRING'*，并允许用户函数跳回提示符。|
