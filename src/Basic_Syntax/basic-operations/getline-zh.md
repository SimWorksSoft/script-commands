---
title: getline
description: 介绍基本操作中 `getline` 命令的用途、语法和示例。
keywords: getline,Basic Operations,基本操作
businessId: Script-Commands_getline
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# getline

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
获取一行输入。

`getline` 返回一个包含 N 个元素的结构体，其中包含由 FN 指定的文件中某一行的所有词元（token）。词元之间以空白字符分隔。数值会以数值标量的形式存入结构体，其余内容则以标量字符串的形式存入。

结构体元素具有数字索引，编号从 1 到 N。第 1 个元素包含该行的第 1 个词元，第 N 个元素包含该行的最后一个词元。换行符不会作为词元返回。

`getline` 还会将一对单引号 `'` 括起来的所有内容（包括转义字符）识别为字符串。
`getline` 始终返回一个结构体对象。当读取到空行时，`getline` 返回一个仅包含单个字段且其值为空字符串的结构体。遇到文件结束符（EOF）时，`getline` 将终止读取。

第二个可选参数 LL 会强制 `getline` 将整行（包含换行符）作为字符串返回，而不进行任何解析。如果 LL <= 0，则 `getline` 最多读取 512 个字符的行；如果 LL > 0，则 `getline` 最多读取 LL 个字符的行。使用 LL 时，返回值是单个字符串而非结构体。如果在使用 LL 时遇到 EOF，则返回数值 0。

**语法**
|代码|功能|
|:---|:---|
|`out = getline(FN)`|返回一个包含 N 个元素的结构体，包含由 *FN* 指定的文件中某一行的所有词元。|
|`out = getline(FN, LL);`|将整行（包含换行符）作为字符串返回。如果 LL <= 0，则 `getline` 最多读取 512 个字符的行；如果 LL > 0，则 `getline` 最多读取 LL 个字符的行。|

**示例**
假设有一个名为 *test* 的文件，包含以下各行：
```msf
jcool  259  4 1075  822 vt01     S   Dec 29  9:32 X :0 -p 1 -s 5 
jcool  256  0   21    0 console  S   Dec 29  0:00 startx 
jcool  261  0  338   88 console  S   Dec 29  0:16 twm 
jcool  288  8  635  333 ?        S   Dec 29  2:00 emacs 
jcool  287  0  408   65 console  S   Dec 29  0:01 xclock 
```
运行以下代码：
```msf
tmp = getline( 'test' );
```
将生成一个名为 *tmp*、包含 16 个元素的结构体变量：tmp.[1] 为字符串 `'jcool'`，tmp.[16] 为数字 5。下一次调用 `getline()` 将读取文件中的第二行，并创建一个包含这些元素的新结构体。

读取整个文件内容：
```msf
ans = getline('file_name');
if (length (ans)) 

  # do something with ans
else
  # finish up
end
```
由于在没有输入时 `getline` 返回空结构体，因此可以通过检查返回结构体的长度来判断何时终止输入循环。

使用 `getline` 的可选第二个参数，我们可以读取旧式 Fortran 格式化输出。例如，假设文件内容如下：
```msf
0.1285186E+000.1463163E+000.0000000E+000.0000000E+000.0000000E+000.0000000E+00
0.0000000E+000.0000000E+000.0000000E+000.0000000E+000.7322469E-010.5245288E-01
0.0000000E+00-.9399651E-010.2397120E-01-.6551484E-010.2616772E+020.5796479E-01
0.0000000E+000.2500000E+000.7788281E-010.2121489E-010.0000000E+00-.1345507E+00
0.1516225E-01-.1284981E+000.1136876E+020.3010250E-010.0000000E+00-.2500000E+00
```
可以执行：
```msf
lv = strtod (getline (FN, 14));
```
并利用该结果获得包含每行数值的向量。

**另见**
[`strsplt`](strsplt-zh.md)
