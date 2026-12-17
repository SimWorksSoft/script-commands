---
title: ifft
description: Inverse Fast Fourier Transform Algorithm.
keywords: ifft,Advanced Maths,高等数学
businessId: Script-Commands_ifft
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# ifft

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Inverse Fast Fourier Transform Algorithm.

**Syntax**
|Code|Function|
|:---|:---|
|`v = ifft(D);`|Returns the inverse Fourier transform matrix with the same dimension as the matrix D.|
|`v = ifft(D, N);`|Calculates  the *N* point inverse discrete Fourier transform (DFT) of D by using inverse fast Fourier transform algorithm.|

**See also**
[`fft2`](fft2.md)
