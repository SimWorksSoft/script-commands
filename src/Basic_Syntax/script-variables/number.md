---
title: number
description: The data type to store integer, floating point format or complex number type data.
keywords: number,Script Variables,变量和常量
businessId: Script-Commands_number
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# number

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
The data type to store integer, floating point format or complex number type data.

**Syntax**

|Code|Function|
|:---|:---|
|`a = num;`|Creates an integer or floating point number type variable named *a*, and its value is *num*.|
|`z = real_part + imag_parti;`|Creates a complex number type variable named *z*, whose real part is *real_part* and imaginary part is *imag_part*.|
|`z = real_part + imag_partj;`|Creates a complex number type variable named *z*, whose real part is *real_part* and imaginary part is *imag_part*.|

The name of the number type variable can  consist of numbers, letters and underscore characters(_). But the keywords of the script library like `if`, `else`, `elseif`, `while`, `for`, `break`, `continue`, `return`, `function`, `end`, `local`, `global`, `static`, `struct`, `try`, `catch` can not be used.

**Operation**
There are many operations that can be used on number type data.
When using these operations, the precedence levels are important. The operator precedence rules are listed below, ordered from highest to lowest precedence level:
|Priority| Description(Character) |
|:---|:---|
|1(highest)| parentheses `( )` |
|2|logical negation ( `~` ) |
|3|complex conjugate ( `'` ) , transpose ( `.'` ) |
|4|matrix power ( `^` ), power ( `.^` )|
|5|unary plus ( `+` ), unary minus ( `-` ) |
|6|multiplication ( `.*` ), right division ( `./` ), left division ( `.\` ), matrix multiplication ( `*` ), matrix right division ( `/` ), matrix left division ( `\` ) |
|7|addition ( `+` ), subtraction ( `-` ) |
|8|less than ( `<` ), less than or equal to ( `<=` ), greater than ( `>` ), greater than or equal to ( `>=` ) |
|9|equal to ( `==` ) ,  not equal to ( `~=` ) |
|10| logical AND ( `&` ) |
|11| logical OR ( `\|` ) |
|12(lowest)| colon operator ( `:` ) |

**Example**
Example 1 :
Create a complex number.
```msf
z = 3.2 + 2j ;  # create a complex number
```

Result:
```msf
z =
      3.2 +           2i
```

Example 2 :
The default precedence can be overridden using parentheses.

```msf
a = 2;
b = a + 1 .* 2;
d = (a + 1) .* 2;
```
Result :

```msf
b =
             4
             
d =
             6
```
