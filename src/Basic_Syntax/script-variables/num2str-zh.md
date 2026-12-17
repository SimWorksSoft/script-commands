---
title: num2str
description: 介绍变量和常量中 `num2str` 命令的用途、语法和示例。
keywords: num2str,Script Variables,变量和常量
businessId: Script-Commands_num2str
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# num2str

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Converts a number object into a string object.

**Syntax**
|Code |Function| 
|:---|:---|
|`s = num2str(x);` |Converts the number *x* into a string object.|
|`s = num2str(x, 'fm');` |Converts the number *x* into a string object using the format *'fm'*.|

**Example**

```msf
a = 2;

# to see the data type of a 
printf("the data type of a : %s \n", class(a));  

# to see the data type of as
as = num2str(a);
printf("the data type of as : %s \n", class(as));  

```
Result:
```msf
the data type of a : num 
the data type of as : string 

```
