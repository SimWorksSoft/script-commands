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

**描述**
定义作用域为当前文件的变量。
该关键字用于定义静态变量，静态变量仅在当前文件内有效。静态变量可以在函数内部使用，但无法在当前文件之外访问。

**语法**

|代码|功能|
|:---|:---|
|`static(var_1, var_2, ... , var_n);`|将变量 *var_1, var_2, ... , var_n* 定义为静态变量。|

**示例**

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

结果：

```msf
    
    a:this_changed
    a:fun1_changed
    a:fun2_changed
    
```
