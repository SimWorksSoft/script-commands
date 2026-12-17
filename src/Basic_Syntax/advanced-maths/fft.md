---
title: fft
description: Fast Fourier Transform Algorithm.
keywords: fft,Advanced Maths,高等数学
businessId: Script-Commands_fft
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# fft

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Fast Fourier Transform Algorithm.

**Syntax**
|Code|Function|
|:---|:---|
|` v = fft(D);`|Calculates  the discrete Fourier transform (DFT) of D using a fast Fourier transform (FFT) algorithm.|
|` v = fft(D, N, dim);`|Calculates  the *N* point discrete Fourier transform (DFT)  of D using a fast Fourier transform (FFT) algorithm.|
|` v = fft(D, N, dim);`|Calculates  the *N* point discrete Fourier transform (DFT)  of D along the dimension designated by *dim* using a fast Fourier transform (FFT) algorithm.|

**Example**
```msf
f1 = 10;     # frequency in Hz
f2 = 15;
fs = 120;    # sampling frequency in Hz
Ts = 1/fs;   # sampling period
t = -5:Ts:5;
L = length(t);

# time signal
x_t = cos(2*pi*f1*t) + sin(2*pi*f2*t);

# frequency spectrum
x_f = fft(x_t);

# frequency vector
f = 0:1:(L-1);
f = f*(fs/L); 

# plot amplitude spectrum
figure;
plot(f, abs(x_f));
xlabel('f (Hz)');
ylabel('abs(x_f)');
title('amplitude spectrum');
```

Result(amplitude spectrum):
![fft_example_modified.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/fft_example_modified.png)

**See also**
[`fftshift`](fftshift.md)
