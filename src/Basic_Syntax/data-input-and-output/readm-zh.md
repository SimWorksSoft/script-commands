---
title: readm
description: 介绍数据的导入和导出中 `readm` 命令的用途、语法和示例。
keywords: readm,Data Input and Output,数据的导入和导出
businessId: Script-Commands_readm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# readm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从文件中读取 ASCII 矩阵。

`readm` 从字符串参数 FILENAME 指定的文件中读取通用数据矩阵。返回值为新创建的矩阵。第二个参数为可选参数，是一个两元素矩阵，用于指定要读取的矩阵大小。

如果未指定矩阵大小，则矩阵按行填充输入数据。否则（如果指定了大小），矩阵在读取输入时按列填充。

文件格式为通用 ASCII 格式。矩阵的行之间以换行符分隔，列之间以空白字符分隔。数据之前或之后多余的换行符会干扰 `readm`，并可能导致错误信息。一个文件中只能存储一个矩阵。如果需要在单个文件中存储多个矩阵，请使用 `write` 和 `read`。

`readm` 只能读取数值矩阵。读取字符串矩阵的结果是未定义的。

**语法**
|代码|功能|
|:---|:---|
|`readm(FILENAME)`|从名为 FILENAME 的文件中读取 ASCII 矩阵。读取输入数据时，矩阵按行填充。|
|`readm( FILENAME, [NR, NC] )`|从名为 FILENAME 的文件中读取 ASCII 矩阵。读取数据时，由向量 [NR, NC] 指定大小的矩阵按列填充。|

**示例**

```msf
1 2 3 4
5 6 7 8
9 10 11 12
```

上述位于名为 'test' 的文件中的数值可以按如下方式读入：

```msf
 > a = readm('test')
 a =
 matrix columns 1 thru 4
        1          2          3          4  
        5          6          7          8  
        9         10         11         12 
```

`readm` 用于从其他程序读取数据。在许多情况下，简单的 awk 脚本可以将其他程序的输出过滤为一列或多列数据。`readm` 会将数据读入矩阵中，随后如有需要可对矩阵进行重塑（reshape）。

**注意**
`readm` 无法预先知道所读取矩阵的行数。这是因为 `readm` 可以与管道和进程输出配合使用，以流的形式获取矩阵。`readm` 使用启发式方法猜测每次应分配多少行矩阵内存。如果启发式方法的性能不符合您的预期，可以指定第二个可选参数 `[NR, NC]`。该启发式方法在内存使用上刻意偏向保守。

 `readm ( 'filename' , [NR, NC] )`

**另见**
[`reshape`](../basic-maths/reshape-zh.md), [`getline`](../basic-operations/getline-zh.md), [`fopen`](fopen-zh.md), [`fread`](fread-zh.md), [`writem`](writem-zh.md)
