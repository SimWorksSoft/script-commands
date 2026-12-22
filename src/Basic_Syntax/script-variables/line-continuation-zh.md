---
title: line continuation ( ... )
description: 介绍变量和常量中 `line continuation ( ... )` 命令的用途、语法和示例。
keywords: line continuation ( ... ),Script Variables,变量和常量
businessId: Script-Commands_line-continuation
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# line continuation ( ... )

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
在下一行继续当前命令。

**语法**
|代码|功能|
|:---|:---|
|`...`|在下一行继续当前命令。|

**示例**

以下两个表达式是等价的：

```msf
a = 1+2+3+4

b = 1+2+3...
    +4
```

结果：
```msf
a =
            10
            
b =
            10            

```
