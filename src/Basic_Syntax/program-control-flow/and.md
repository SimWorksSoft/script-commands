---
title: and
description: and is a logical operator that returns true if both operands are true; otherwise it returns false. In the software, true is represented as 1 and false as 0.
keywords: and,Program Control Flow,程序控制流程
businessId: Script-Commands_and
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# and

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**

`and` is a logical operator that returns `true` if both operands are `true`; otherwise it returns `false`. In the software, `true` is represented as `1` and `false` as `0`.

**Syntax**

| Code | Function |
|:---|:---|
| `expr1 and expr2` | Logical AND. Returns `1` if both `expr1` and `expr2` are `true`; otherwise returns `0`. Equivalent to `expr1 & expr2`. |

**Example**

```msf
a = 1;
b = 2;
c = (a == 1 and b == 2);
d = (a == 0 and b == 2);
c
d
```

Result:

```msf
c = 
1
d = 
0
```

**See also**
[`or`](or.md)
