---
title: static variable
description: 介绍变量和常量中 `static variable` 命令的用途、语法和示例。
keywords: static variable,Script Variables,变量和常量
businessId: Script-Commands_static-variable
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# static variable

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Defines a variable whose scope is the current file.
This keyword is used to define static variables, which only act in the current file. The static variables can even be used inside functions, but they cannot be accessed outside the current file.

**Syntax**

|Code|Function|
|:---|:---|
|`static(var_1, var_2, ... , var_n);`|Defines the variables *var_1, var_2, ... , var_n* are static variables.|

**Example**

```msf
    static(a);            # define a static variable
    function fun1()
        printf("a:%s\n",a);
        a='fun1_changed'; # changed in fun1
    end;
    
    function fun2()
        printf("a:%s\n",a);
        a='fun2_changed'; # changed in fun2
    end;

    a='this_changed';
    fun1();
    fun2();
    printf("a:%s\n",a);
```

Result :

```msf
    
    a:this_changed
    a:fun1_changed
    a:fun2_changed
    
```
