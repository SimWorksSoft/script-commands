---
title: compan
description: Companion matrix.
keywords: compan,Basic Maths,基础数学
businessId: Script-Commands_compan
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# compan

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Companion matrix.

If the input *P* is a (n+1)-vector, `compan( P )` is the n-by-n companion matrix whose first row is -P(2:n+1)/P(1).

**Syntax**
|Code|Function|
|:---|:---|
|`out = compan( P );`|Returns the companion matrix of *P* . |

**See also**
[`inv`](../matrix-calculations/inv.md)
