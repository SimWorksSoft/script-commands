---
title: function handle
description: A function handle is a variable that links function. It finds the corresponding function according to the function name. You can understand it as a shortcut...
keywords: function handle,Functions,函数
businessId: Script-Commands_function-handle
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# function handle

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
A function handle is a variable that links function. It finds the corresponding function according to the function name. You can understand it as a shortcut for function variable.

**Syntax**

|Code|Function|
|:---|:---|
|`f = @myfunction;`|Creates a handle for the function named *myfunction* by adding an `@` symbol before the function name.|

> @ can be followed by function or undefined variable, but cannot be used on a defined variable, see the following example to understand this.

```msf
>a = 2
           2  

>@a

    'a' was previously used as a variable,conflicting with its use here as the name of a function

    on line: 1

```
**Example**

You call a function using a handle the same way you call the function directly. For example, suppose that you have a function named computeSquare, defined as:
```msf
function y = computeSquare(x)
    y = x.^2;
end
```

Create a handle and call the function to compute the square of four.
```msf
f = @computeSquare;
a = 4;
b = f(a)   
```

Result:
```msf
computeSquare =
	<user-function>
b =
            16
```

If the function does not require any inputs, then you can call the function with empty parentheses, such as
```msf
h = @rand;

h()
```
Result:

```msf
val =
   0.647483885	
```

Without the parentheses, it represents the function handle itself.
```msf
h = @clearall
h
```
Result:
```msf
function_handle with value:
@clearall
```
