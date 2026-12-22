---
title: string
description: 介绍变量和常量中 `string` 命令的用途、语法和示例。
keywords: string,Script Variables,变量和常量
businessId: Script-Commands_string
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# string

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
字符的序列或数组。

**语法**
|代码|功能|
|:---|:---|
|`s = 'str'`|使用 *' '* 创建名为 *s* 的字符串。|
|`s = "str"`|使用 *" "* 创建字符串 *s*。使用 *" "* 时，转义字符会生效。|
|`s = s_1 + s_2;`|将字符串 *s_1* 和字符串 *s_2* 拼接在一起。|

> 使用 *" "* 时，转义字符会生效。下表列出了脚本库支持的常见转义字符。

|字符|描述|
|:---|:---|
|`\n`|换行符（LF）|
|`\t`|水平制表符（HT）|
|`\f`|换页符（FF）|
|`\b`|退格符（BS）|
|`\r`|回车符（CR）|
|`\a`|响铃符（BEL）|
|`\v`|垂直制表符（VT）|
|`\\`|反斜杠|
|`\"`|双引号|

**示例**
示例 1：

```msf

s = "aaa\nbbb"    # \n escape to newline
s2 = "ccc\"ddd"   # \" escape to "

```

结果：

```msf
s =
aaa
bbb  
s2 =
ccc"ddd 
```
示例 2：
```msf
s_1 = 'Hello';
s_2 = 'world';

s_3 = s_1 + ',' + s_2 + '!'

```

结果：

```msf
s_3 =
Hello,world!
```

**另见**
[`num2str`](num2str-zh.md), [`str2num`](str2num-zh.md)
