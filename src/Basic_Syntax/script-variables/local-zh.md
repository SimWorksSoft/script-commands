---
title: local
description: 介绍变量和常量中 `local` 命令的用途、语法和示例。
keywords: local,Script Variables,变量和常量
businessId: Script-Commands_local
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# local

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将变量声明为函数的局部变量。
该关键字只能在函数内部使用，用于将变量声明为函数的局部变量。不过默认情况下，函数内部的变量本身就是局部变量。

**语法**
|代码|功能|
|:---|:---|
|`local(var_1, var_2,... , var_n )`|将变量 *var_1*、*var_2*、...、*var_n* 声明为函数的局部变量。|

**示例**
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

结果：
```msf
    
    global_var1
    global_var2
    local_var1
    local_var2
    
 ```
