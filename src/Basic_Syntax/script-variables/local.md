---
title: local
description: Declares variables are local variables of the function. This keyword can only be used in a function to declare a variable as a local variable of a function....
keywords: local,Script Variables,变量和常量
businessId: Script-Commands_local
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# local

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Declares variables are local variables of the function.
This keyword can only be used in a function to declare a variable as a local variable of a function. Although by default, variables within functions are local.

**Syntax**
|Code|Function|
|:---|:---|
|`local(var_1, var_2,... , var_n )`|Declares variables *var_1*, *var_2*, ..., *var_n*  are local variables of the function. |

**Example**
```msf
    function fun()
        local(a,b);
        a='local_var1'; #define local variable
        b='local_var2';
        printf("%s\n%s\n",a,b);
    end;

    a='global_var1';    #define global variable
    b='global_var2';
    printf("%s\n%s\n",a,b); #display global variable
    fun();  #display local variable
```

Result :
```msf
    
    global_var1
    global_var2
    local_var1
    local_var2
    
 ```
