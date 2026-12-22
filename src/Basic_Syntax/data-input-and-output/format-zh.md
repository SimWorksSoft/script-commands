---
title: format
description: 介绍数据的导入和导出中 `format` 命令的用途、语法和示例。
keywords: format,Data Input and Output,数据的导入和导出
businessId: Script-Commands_format
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# format

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
设置打印格式。

`format` 用于设置所有数值输出的输出打印格式。如果未提供任何参数，则将输出打印格式重置为默认值。

**语法**
|代码| 功能 |
|:---|:---|
|`out = format( )`|设置所有数值输出的输出打印格式。如果未提供参数，则将输出打印格式重置为默认值。|
|`out = format( PRECISION )`|按指定的精度设置所有数值输出的输出打印格式。|
|`out = format( WIDTH, PRECISION )`|按指定的最小字段宽度和精度设置所有数值输出的输出打印格式。|

输入参数的含义如下：

- PRECISION
表示数值打印的精度。例如，如果 PRECISION 的值为 4，则数值将打印 4 位有效数字。

- WIDTH
表示格式化输出的最小字段宽度。

`format` 返回一个包含先前宽度和精度值的 2 元素矩阵。随后可以使用该矩阵重置格式。

**示例**
示例 1：

```msf
123456789.123456789
format(10);
123456789.123456789
```
结果：
```msf
val =
   123456789
val =
 123456789.1


```

示例 2：

```msf
format();
a = rand(3,3) 
format(10);
a
format(15,10);
a

```
结果：

```msf 
a =
       0.57      0.831      0.462
      0.683     0.0735      0.435
      0.396      0.464       0.63
a =
   0.5701993108   0.8312915564   0.4622091651
   0.6828844547  0.07354432344   0.4351293147
   0.3963157833   0.4644346535   0.6302834153
a =
     0.5701993108     0.8312915564     0.4622091651
     0.6828844547    0.07354432344     0.4351293147
     0.3963157833     0.4644346535     0.6302834153
```
