---
title: nargin
description: Returns the number of input parameters that are given in the call currently of the specified function. This function can only be used in a function body.
keywords: nargin,Functions,函数
businessId: Script-Commands_nargin
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# nargin

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the number of input parameters that are given in the call currently of the specified function.
This function can only be used in a function body.

**Syntax**
|Code|Function|
|:---|:---|
|`nargin`|Returns the number of input parameters that are given in the call currently of the specified function.|

**Example**
``` msf
function fun(a,b,c)
    'nargin is:'
    nargin
end;

fun(1)
        
fun(1, 2)
        
```
Result:
```msf
val =
nargin is:  
val =
             1
val =
nargin is:  
val =
             2
```

**See also**
[`nargout`](nargout.md)
