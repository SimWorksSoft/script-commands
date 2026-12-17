---
title: num2str
description: Converts a number object into a string object.
keywords: num2str,Script Variables,变量和常量
businessId: Script-Commands_num2str
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# num2str

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
