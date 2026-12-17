---
title: fftshift
description: Shifts zero frequency component to center of spectrum.
keywords: fftshift,Advanced Maths,高等数学
businessId: Script-Commands_fftshift
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fftshift

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Shifts zero frequency component to center of spectrum.

**Syntax**
|Code|Function|
|:---|:---|
|` v = fftshift(D);`|Shifts zero frequency component to center of spectrum for *D*.|
|`v = fftshift(D, dim);`|Shifts zero frequency component to center of spectrum for *D* along the designated dimension *dim*.|

**Example**

```msf
f0 = 20;     # frequency in Hz
fs = 120;    # sampling frequency in Hz
Ts = 1/fs;   # sampling period
t = 0:Ts:20;
L = length(t);

# time signal
x_t = sin(2*pi*f0*t) ;

# frequency spectrum  
x_f = fftshift( fft(x_t) );
L_h = (L-1)./2;

# frequency vector 
f = -L_h:1:L_h;
f = f * fs /L;

# plot amplitude spectrum
figure;
plot(f, abs(x_f));
xlabel('f (Hz)');
ylabel('abs(x_f)');
title('amplitude spectrum');
```

Result(amplitude spectrum):
![fftshift_example_modified.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/fftshift_example_modified.png)

**See also**
[`fft`](fft.md)
