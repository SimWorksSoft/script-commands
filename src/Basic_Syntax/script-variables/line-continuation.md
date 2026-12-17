---
title: line continuation ( ... )
description: Continues the current command on the following line.
keywords: line continuation ( ... ),Script Variables,变量和常量
businessId: Script-Commands_line-continuation
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# line continuation ( ... )

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Continues the current command on the following line.

**Syntax**
|Code|Function|
|:---|:---|
|`...`|Continues the current command on the following line.|

**Example**

The following two expressions are equivalent:

```msf
a = 1+2+3+4

b = 1+2+3...
    +4
```

Result :
```msf
a =
            10
            
b =
            10            

```
