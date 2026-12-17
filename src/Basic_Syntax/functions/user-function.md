---
title: user function
description: Use the function command to create your own script functions, which allows you to write more reusable, maintainable, and understandable code. User-defined...
keywords: user function,Functions,函数
businessId: Script-Commands_user-function
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# user function

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Use the `function` command to create your own script functions, which allows you to write more reusable, maintainable, and understandable code. User-defined functions support arbitrary input and output variables.

**Syntax**
*Declaration:*

|Code|Function|
|:---|:---|
|`function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ... , x_m)`|Declares a function named *'usr_func'* . The *x_1, x_2, ..., x_m* are input variables and *y_1, y_2, ..., y_n* are output variables.|
|`function usr_func(x)`|If there is no output, this format can be used.|
|`function [] = usr_func(x)`|If there is no output, this format can be used.|

*Definition:*

The detailed definition of the user function is as follows. The *x_1, x_2, ..., x_m* are input variables and *y_1, y_2, ..., y_n* are output variables. 
```msf
function [y_1, y_2, ... , y_n ] = usr_func(x_1, x_2, ..., x_m)
    
    statements;

end
```

> **Name** Valid function names follow the same rules as variable names. They must consist of letters, digits, or underscore characters(_). The function's name is arbitrary, but it cannot be the same name as the built-in functions.

*Call:* 
When calling the function, use the function's name.
*Scope:* 
The scope of the user function is global generally; when defining a static function, the function's scope is limited to the file.
*Save:*
When saving the function, the file's name and function's name are independent (recommended to be consistent), which is different from MATLAB.
*Load:*
When using `load` to load the function, use the full path of the file.

**Example**

Example 1:
Define a function to add two numbers.

```msf
function y=add(a,b)
    y=a+b;
end
```
Example 2:

Functions can also be nested into other function definitions. The following example shows using an add function to create another add function with 4 input arguments:
```msf
function y=add(a,b)
    y=a+b;
end
function y=add4(a,b,c,d)
    y=add(add(a,b),add(c,d));
end
```

Note that the function "add" needs to be defined in the global scope, and it won't be recognized if it is defined inside the "add4" function. The following definitions of the functions will give an error:

```msf
function y=add4(a,b,c,d)
    function y=add(a,b)
        y=a+b;
    end
    y=add(add(a,b),add(c,d));
end
```
Result:
```msf
function decl not allowed inside function 
on line: 2,
```

Example 3:
Save and load user function.
Step 1: Suppose the following function is saved in 'D:/myfunction.msf'.
```msf
function y=add(a,b)
    y=a+b;
end;
```
Step 2: Load the file that contains the functions to add your functions into the script interpreter. Once the functions are added, they can be used in subsequent commands.
```msf
load('D:/myfunction.msf');
a = 1;
b = 3;
add(a,b)

```
Result: 
```msf
val =
             4

```

**See also**
[`load`](../data-input-and-output/load.md), [`save`](../data-input-and-output/save.md), [`nargin`](nargin.md), [`nargout`](nargout.md)
