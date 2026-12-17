---
title: nargout
description: 介绍函数中 `nargout` 命令的用途、语法和示例。
keywords: nargout,Functions,函数
businessId: Script-Commands_nargout
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# nargout

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**Description**
Returns the number of output parameters in the call currently of the specified function.
This function can only be used in a function body.

**Syntax**
|Code|Function|
|:---|:---|
|`nargout`|Returns the number of output parameters in the call currently of the specified function.|

**Example**
```msf
function [ b, c] = fun()
   
    b = 2;
    c = 3;
    'nargout is:'
    nargout

end;


[b, c] = fun();

```

Result:
 ```msf
 val =
nargout is:  
val =
             2
 
```
**See also**
[`nargin`](nargin-zh.md)
