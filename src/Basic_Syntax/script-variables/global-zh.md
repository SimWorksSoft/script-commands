---
title: global
description: 介绍变量和常量中 `global` 命令的用途、语法和示例。
keywords: global,Script Variables,变量和常量
businessId: Script-Commands_global
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# global

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将变量声明为全局变量。
`global` 关键字允许您在函数作用域之外修改变量，通常用于在函数内部创建全局变量并在函数外部修改它。

**语法**

|代码|功能|
|:---|:---|
|`global(var_1, var_2,... , var_n )`|将变量 *var_1*、*var_2*、...、*var_n* 声明为全局变量。|

**示例**
```msf
function fun()
    global(a,b); # use global variables
    a='fun_var1';
    b='fun_var2';
  

end;

# change global variable
a = 'var1'; 
b = 'var2'; 
  printf("%s \n %s \n", a, b ); 
# display
fun()

```
结果：
```msf    
  
var1 
 var2
```
