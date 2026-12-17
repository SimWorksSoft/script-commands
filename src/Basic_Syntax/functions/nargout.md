---
title: nargout
description: Returns the number of output parameters in the call currently of the specified function. This function can only be used in a function body.
keywords: nargout,Functions,函数
businessId: Script-Commands_nargout
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# nargout

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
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
[`nargin`](nargin.md)
