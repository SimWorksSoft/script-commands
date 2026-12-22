---
title: number
description: 介绍变量和常量中 `number` 命令的用途、语法和示例。
keywords: number,Script Variables,变量和常量
businessId: Script-Commands_number
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# number

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
用于存储整数、浮点数或复数类型数据的数据类型。

**语法**

|代码|功能|
|:---|:---|
|`a = num;`|创建一个名为 *a* 的整数或浮点数类型变量，其值为 *num*。|
|`z = real_part + imag_parti;`|创建一个名为 *z* 的复数类型变量，其实部为 *real_part*，虚部为 *imag_part*。|
|`z = real_part + imag_partj;`|创建一个名为 *z* 的复数类型变量，其实部为 *real_part*，虚部为 *imag_part*。|

数值类型变量的名称可以由数字、字母和下划线（`_`）组成，但不能使用脚本库的关键字，例如 `if`、`else`、`elseif`、`while`、`for`、`break`、`continue`、`return`、`function`、`end`、`local`、`global`、`static`、`struct`、`try`、`catch`。

**运算**
数值类型数据支持多种运算。
使用这些运算时，优先级非常重要。运算符优先级规则按从高到低排列如下：

|优先级|描述（符号）|
|:---|:---|
|1（最高）|括号 `( )`|
|2|逻辑非（`~`）|
|3|复共轭转置（`'`）、转置（`.'`）|
|4|矩阵幂（`^`）、按元素幂（`.^`）|
|5|一元正号（`+`）、一元负号（`-`）|
|6|按元素乘法（`.*`）、按元素右除（`./`）、按元素左除（`.\`）、矩阵乘法（`*`）、矩阵右除（`/`）、矩阵左除（`\`）|
|7|加法（`+`）、减法（`-`）|
|8|小于（`<`）、小于等于（`<=`）、大于（`>`）、大于等于（`>=`）|
|9|等于（`==`）、不等于（`~=`）|
|10|逻辑与（`&`）|
|11|逻辑或（`\|`）|
|12（最低）|冒号运算符（`:`）|

**示例**
示例 1：
创建一个复数。
```msf
z = 3.2 + 2j ;  # create a complex number
```

结果：
```msf
z =
      3.2 +           2i
```

示例 2：
可以使用括号覆盖默认的运算符优先级。

```msf
a = 2;
b = a + 1 .* 2;
d = (a + 1) .* 2;
```
结果：

```msf
b =
             4
             
d =
             6
```
