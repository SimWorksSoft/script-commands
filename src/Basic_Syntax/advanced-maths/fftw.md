---
title: fftw
description: Transforms a frequency vector from the input time vector.
keywords: fftw,Advanced Maths,高等数学
businessId: Script-Commands_fftw
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fftw

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Transforms a frequency vector from the input time vector.

**Syntax**
|Code|Function|
|:---|:---|
|`f = fftw(t, zero_pad);`|Returns the angular frequency vector of time vector *t*. The parameter *zeros_pad* determines the number of elements in the frequency vector.|

*Note:*
When the length of time vector is larger than zero_pad, zero_pad is exchanged as a new number, also a power of 2, up to the next power of 2 longer than the length of time; when the interval of the time is not an equal-radio data, also could calculate.

**Example**

```msf
t = [0.1, 1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.2, 8.1, 9.1];
zero_pad  = 2^4;
w  = fftw(t,zero_pad);
```
Result:
```msf
w =
 columns 1 through 8
             0   0.392699082   0.785398163    1.17809725    1.57079633    1.96349541    2.35619449    2.74889357

 columns 9 through 16
    3.14159265    3.53429174    3.92699082     4.3196899    4.71238898    5.10508806    5.49778714    5.89048623
```

**See also**
[`fft`](fft.md)
