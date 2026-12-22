---
title: printf
description: 介绍数据的导入和导出中 `printf` 命令的用途、语法和示例。
keywords: printf,Data Input and Output,数据的导入和导出
businessId: Script-Commands_printf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# printf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
此 `printf` 函数是 C 语言 `printf()` 的受限实现，不支持所有 C 语言数据类型。

**语法**
|代码| 功能 |
|:---|:---|
|`out = printf ( formatstring , VARi ... )`|格式化打印输出。|

输入参数的含义如下：
- formatstring
该参数必须是有效的 `printf` 格式字符串。
- VARi
VARi 为任意数量与格式字符串匹配的常量或变量。`printf` 无法将向量、矩阵或结构体对象作为一个整体打印输出。有效的打印对象为字符串、常量和标量。

**示例**

以下示例展示了如何打印带标注的矩阵内容。
```msf
a = rand(2,3);
a_size = size(a);

for(i = 1 : a_size(1))
 
  for(j = 1 : a_size(2))
  
    printf("a[%i;%i] = %f\n", i, j, a[i,j]);
  end
end
```
结果：
```msf
a[1;1] = 0.110975
a[1;2] = 0.773031
a[1;3] = 0.131552
a[2;1] = 0.699178
a[2;2] = 0.956544
a[2;3] = 0.228156

```     
不过，使用以下命令会更高效：
```msf
print(a);
```

**另见**
[`fprintf`](fprintf-zh.md), [`sprintf`](sprintf-zh.md), [`write`](write-zh.md), [`fread`](fread-zh.md)
