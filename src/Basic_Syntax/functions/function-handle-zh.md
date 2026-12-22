---
title: function handle
description: 介绍函数中 `function handle` 命令的用途、语法和示例。
keywords: function handle,Functions,函数
businessId: Script-Commands_function-handle
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# function handle

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
函数句柄是一个关联函数的变量。它根据函数名查找对应的函数，可以将其理解为函数变量的快捷方式。

**语法**

|代码|功能|
|:---|:---|
|`f = @myfunction;`|通过在函数名前添加 `@` 符号，为名为 *myfunction* 的函数创建句柄。|

> `@` 后面可以跟函数名或未定义的变量，但不能用于已定义的变量，参见以下示例以了解详情。

```msf
>a = 2
           2  

>@a

    'a' was previously used as a variable,conflicting with its use here as the name of a function

    on line: 1

```
**示例**

使用句柄调用函数的方式与直接调用函数相同。例如，假设有一个名为 `computeSquare` 的函数，定义如下：
```msf
function y = computeSquare(x)
    y = x.^2;
end
```

创建一个句柄并调用该函数来计算 4 的平方。
```msf
f = @computeSquare;
a = 4;
b = f(a)   
```

结果：
```msf
computeSquare =
	<user-function>
b =
            16
```

如果函数不需要任何输入参数，可以使用空括号调用该函数，例如：
```msf
h = @rand;

h()
```
结果：

```msf
val =
   0.647483885	
```

如果不加括号，则表示函数句柄本身。
```msf
h = @clearall
h
```
结果：
```msf
function_handle with value:
@clearall
```
