---
title: format
description: Sets the printing format.
keywords: format,Data Input and Output,数据的导入和导出
businessId: Script-Commands_format
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# format

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the printing format.

`format` sets the output print format for all numeric output. If no arguments are supplied, then the output print formats are reset to the default values.

**Syntax**
|Code| Function |
|:---|:---|
|`out = format( )`|Sets the output print format for all numeric output. If no arguments are supplied, then the output print formats are reset to the default values.|
|`out = format( PRECISION )`|Sets the output print format for all numeric output with  designated precision.|
|`out = format( WIDTH, PRECISION )`|Sets the output print format for all numeric output with  designated minimum field width and  precision.|

The meanings of the input parameters are as follows:

- PRECISION
Represents the precision with which numbers will be printed. For instance, if PRECISION has a value of 4, then 4 significant digits will be printed for numeric values.

- WIDTH
Represents the minimum field width of the formatted output.

`format` returns a 2-element matrix containing the previous width and precision values. Subsequently, this matrix can be used to reset format.

**Example**
Example 1:

```msf
123456789.123456789
format(10);
123456789.123456789
```
Result:
```msf
val =
   123456789
val =
 123456789.1


```

Example 2:

```msf
format();
a = rand(3,3) 
format(10);
a
format(15,10);
a

```
Result:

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
