---
title: or
description: or is a logical operator that returns true if at least one operand is true; it returns false only when both operands are false. In the software, true is...
keywords: or,Program Control Flow,程序控制流程
businessId: Script-Commands_or
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# or

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**

`or` is a logical operator that returns `true` if at least one operand is `true`; it returns `false` only when both operands are `false`. In the software, `true` is represented as `1` and `false` as `0`.

**Syntax**

| Code | Function |
|:---|:---|
| `expr1 or expr2` | Logical OR. Returns `1` if at least one of `expr1` or `expr2` is `true`; returns `0` only if both are `false`. Equivalent to `expr1 \| expr2`. |

**Example**

```msf
a = 0;
b = 2;
c = (a == 1 or b == 2);
d = (a == 1 or b == 0);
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
[`and`](and.md)
