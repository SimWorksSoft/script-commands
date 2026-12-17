---
title: sign
description: Returns the sign of A. For a complex scalar, sign returns - A ./ abs (A) . The sign function performs its operation on real and complex matrices in an...
keywords: sign,Basic Maths,基础数学
businessId: Script-Commands_sign
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sign

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the sign of A. For a complex scalar, `sign` returns: `A ./ abs (A)` .
The `sign` function performs its operation on real and complex matrices in an element-by-element fashion.

**Syntax**
|Code| Function |
|:---|:---|
|`out = sign ( A );`|Returns the sign of A.|

**Example**
```msf
z = 3 + 4j;

out = sign(z)
```

Result:
```msf
out =
            0.6 +         0.8i

```
