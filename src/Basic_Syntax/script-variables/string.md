---
title: string
description: The sequence or array of characters.
keywords: string,Script Variables,变量和常量
businessId: Script-Commands_string
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# string

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
The sequence or array of characters.

**Syntax**
|Code|Function|
|:---|:---|
|`s = 'str'`|Uses *' '* to create a string named *s*.|
|`s = "str"`|Uses *" "* to create a string *s*. When using *" "* , the escape character will function. |
|`s = s_1 + s_2;`|Combines the string *s_1* and string *s_2*.|

> When using *" "*, the escape character will functions. The following tabulation lists normal escape characters  script library supports.

|Character | Description
|:---|:---|
|`\n` | line feed (LF) |
|`\t`| horizontal tab (HT) |
|`\f` | page feed (FF) |
|`\b` | backspace (BS) |
|`\r` | carriage return (CR) |
|`\a` | bell (BEL) |
|`\v `| vertical tabulation (VT) |
|`\\` | backslash |
|`\"` | double quotation marks |

**Example**
Example 1:

```msf

s = "aaa\nbbb"    # \n escape to newline
s2 = "ccc\"ddd"   # \" escape to "

```

Result:

```msf
s =
aaa
bbb  
s2 =
ccc"ddd 
```
Example 2:
```msf
s_1 = 'Hello';
s_2 = 'world';

s_3 = s_1 + ',' + s_2 + '!'

```

Result:

```msf
s_3 =
Hello,world!
```

**See also**
[`num2str`](num2str.md), [`str2num`](str2num.md)
