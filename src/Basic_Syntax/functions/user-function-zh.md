---
title: user function
description: 介绍函数中 `user function` 命令的用途、语法和示例。
keywords: user function,Functions,函数
businessId: Script-Commands_user-function
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# user function

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
使用 `function` 命令可以创建自定义脚本函数，从而编写出更具复用性、可维护性和可读性的代码。自定义函数支持任意数量的输入和输出变量。

**语法**
*声明：*

|代码|功能|
|:---|:---|
|`function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ... , x_m)`|声明一个名为 *'usr_func'* 的函数。*x_1, x_2, ..., x_m* 为输入变量，*y_1, y_2, ..., y_n* 为输出变量。|
|`function usr_func(x)`|如果没有输出，可以使用此格式。|
|`function [] = usr_func(x)`|如果没有输出，也可以使用此格式。|

*定义：*

自定义函数的详细定义如下。*x_1, x_2, ..., x_m* 为输入变量，*y_1, y_2, ..., y_n* 为输出变量。
```msf
function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ..., x_m)
    
    statements;

end
```

> **名称** 有效的函数名遵循与变量名相同的规则。函数名必须由字母、数字或下划线（`_`）组成。函数名可以任意指定，但不能与内置函数重名。

*调用：*
调用函数时，直接使用函数名即可。
*作用域：*
自定义函数的作用域通常为全局；定义静态函数时，函数的作用域仅限于当前文件。
*保存：*
保存函数时，文件名和函数名相互独立（建议保持一致），这一点与 MATLAB 不同。
*加载：*
使用 `load` 加载函数时，需要使用文件的完整路径。

**示例**

示例 1：
定义一个用于将两个数相加的函数。

```msf
function y=add(a,b)
    y=a+b;
end
```
示例 2：

函数也可以在其他函数定义中被调用。以下示例展示了如何使用一个加法函数创建另一个带有 4 个输入参数的加法函数：
```msf
function y=add(a,b)
    y=a+b;
end
function y=add4(a,b,c,d)
    y=add(add(a,b),add(c,d));
end
```

注意，函数 `add` 需要在全局作用域中定义；如果将其定义在 `add4` 函数内部，则无法被识别。以下函数定义将会报错：

```msf
function y=add4(a,b,c,d)
    function y=add(a,b)
        y=a+b;
    end
    y=add(add(a,b),add(c,d));
end
```
结果：
```msf
function decl not allowed inside function 
on line: 2,
```

示例 3：
保存并加载自定义函数。
步骤 1：假设以下函数保存在 `'D:/myfunction.msf'` 中。
```msf
function y=add(a,b)
    y=a+b;
end;
```
步骤 2：加载包含该函数的文件，将其添加到脚本解释器中。添加完成后，即可在后续命令中调用该函数。
```msf
load('D:/myfunction.msf');
a = 1;
b = 3;
add(a,b)

```
结果：
```msf
val =
             4

```

**另见**
[`load`](../data-input-and-output/load-zh.md), [`save`](../data-input-and-output/save-zh.md), [`nargin`](nargin-zh.md), [`nargout`](nargout-zh.md)
