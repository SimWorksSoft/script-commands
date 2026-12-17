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
**Description**
Reads ASCII matrix from a file.

`readm` reads a generic matrix of data from the file denoted by the string argument FILENAME. The return value is the newly created matrix. The second, and optional, argument is a two-element matrix that specifies the size of the matrix to read.

If the matrix size is not specified, then the matrix is filled row-wise with the input data. Otherwise (if the size is specified), the matrix is filled column-wise, as the input is read.

The file format is generic ASCII. The rows of the matrix are separated by newlines, and the columns are separated by whitespace. Unnecessary newlines, either before, or after the data will confuse `readm`, and will probably result in an error message. Only one matrix can be stored in a file. If you need to store more than one matrix in a file, use `write`, and `read`.

`readm` can only read in numeric matrices. The result of reading in string matrices is undefined.

**Syntax**
|Code|Function|
|:---|:---|
|`readm(FILENAME)`|Reads ASCII matrix from the file named FILENAME. The matrix is filled row-wise as the input data is read.|
|`readm( FILENAME, [NR, NC] )`|Reads ASCII matrix from the file named FILENAME. The matrix whose size is specified by vector [NR, NC] is filled column-wise when reading data.|

**Example**

```msf
1 2 3 4
5 6 7 8
9 10 11 12
```

The above values in a file called 'test' would be read in like:

```msf
 > a = readm('test')
 a =
 matrix columns 1 thru 4
        1          2          3          4  
        5          6          7          8  
        9         10         11         12 
```

`readm` exists to read in data from other programs. In many cases a simple awk script will filter the other programs output into one or more columns of data. `readm` will read the data into the matrix, then the matrix can be reshaped if necessary.

Notes:
`readm` has no idea how many rows are in the matrix it is reading. This is because `readm` can work with pipes and process output where it gets the matrix as a stream. `readm` uses a heuristic to guess how many rows of the matrix to allocate at one time. A second, optional argument, [NR, NC] can be specified if the heuristic does not yield the performance you desire. The heuristic is purposely memory conservative.

 `readm ( 'filename' , [NR, NC] )`

**See also**
[`reshape`](../basic-maths/reshape-zh.md), [`getline`](../basic-operations/getline-zh.md), [`fopen`](fopen-zh.md), [`fread`](fread-zh.md), [`writem`](writem-zh.md)
