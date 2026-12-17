---
title: clearfunctions
description: 介绍函数中 `clearfunctions` 命令的用途、语法和示例。
keywords: clearfunctions,Functions,函数
businessId: Script-Commands_clearfunctions
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# clearfunctions

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Clears the designated user function.

**Syntax**
|Code|Function|
|:---|:---|
|`clearfunctions;`|Clears all the user functions.|
|`clearfunctions('user_function_name');`|Clears the user function named *'user_function_name'*.|

**Example**
```msf
function y = add(a, b)
    y = a + b;
end;

function y = add3(a, b, c)
    y = a + b + c;
end;

clearfunctions('add');
```
**See also**
[`clear`](../data-input-and-output/clear-zh.md)
