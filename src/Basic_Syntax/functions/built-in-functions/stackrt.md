---
title: stackrt
description: Calculates the reflectance and transmittance of a plane wave incident upon a multilayer thin-film structure. The function returns the fraction of transmitted...
keywords: stackrt,Functions,函数
businessId: Script-Commands_stackrt
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackrt

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Calculates the reflectance and transmittance of a plane wave incident upon a multilayer thin-film structure.  
The function returns the fraction of transmitted and reflected power (`Ts`, `Tp`, `Rs`, `Rp`), as well as the complex reflection and transmission coefficients (`ts`, `tp`, `rs`, `rp`), for both S and P polarizations.

**Syntax**

| Code | Function |
|:---|:---|
| `RT = stackrt(n, d, f);` | Calculates the reflectance and transmittance with default incident angle 0°. |
| `RT = stackrt(n, d, f, theta);` | Calculates the reflectance and transmittance with specified incident angles. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array |  | Refractive indices of each layer. For isotropic non-dispersive materials, `n` is an Nlayers $\times$ 1 vector. For isotropic dispersive materials, `n` is an Nlayers $\times$ Nfreqs matrix where rows correspond to layers and columns correspond to frequency points. For diagonal anisotropic materials: `n` can be Nlayers $\times$ 3 (non-dispersive) or Nlayers $\times$ Nfreqs $\times$ 3 (dispersive), where the third dimension of size 3 contains the diagonal components $[n_x, n_y, n_z]$ (with the constraint $n_x = n_y$); or Nlayers $\times$ 9 (non-dispersive) or Nlayers $\times$ Nfreqs $\times$ 9 (dispersive), where the third dimension of size 9 contains the flattened diagonal tensor in row-major order: $n_{11}, n_{21}, n_{31}, n_{12}, n_{22}, n_{32}, n_{13}, n_{23}, n_{33}$, requiring all off-diagonal components to be zero.|
| `d` | vector |  | Thickness of each layer in meters. The first and last elements should be 0, representing semi-infinite incident and substrate media. |
| `f` | vector |  | Frequency vector in Hz. Can be defined as $f = c / lambda$ . |
| `theta` | vector or scalar | 0 | Incident angle in degrees. |

The output `RT` is a dataset containing the following results:

| Output | Description |
|:---|:---|
| `RT.Rs`, `RT.Rp`, `RT.Ts`, `RT.Tp` | S/P polarization reflectance and transmittance (power ratios) |
| `RT.rs`, `RT.rp`, `RT.ts`, `RT.tp` | S/P polarization complex reflection and transmission coefficients — provided for isotropic and uniaxial anisotropic inputs (optical axis along z, $n_x = n_y$) |
| `RT.Rss`, `RT.Rpp`, `RT.Rsp`, `RT.Rps`, `RT.Tss`, `RT.Tpp`, `RT.Tsp`, `RT.Tps` | Cross‑polarization power coefficients — additionally provided for diagonal anisotropic inputs |
| `RT.rss`, `RT.rpp`, `RT.rsp`, `RT.rps`, `RT.tss`, `RT.tpp`, `RT.tsp`, `RT.tps` | Cross‑polarization complex coefficients — additionally provided for diagonal anisotropic inputs |
| `RT.f` | Frequency vector |
| `RT.lambda` | Wavelength vector in meters |
| `RT.theta` | Angle vector in degrees |

**Example**

**1** This example demonstrates a frequency sweep at normal incidence for a 3-layer film structure (air / SiO₂ / Si / substrate) over the wavelength range of 400 nm to 1000 nm.

```msf
c = 299792458;

Nfreqs = 100;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);

for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

n = [1; 1.5; 2.5; 1.5];
d = [0; 2.5e-6; 2.5e-6; 0];

RT = stackrt(n,d,f);
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**2** This example demonstrates a frequency sweep for a single uniaxial anisotropic layer (optical axis along z) using the 9‑component diagonal tensor format.

```msf
clear;
clc;

c = 299792458;

N_layers = 3;
Nfreqs = 5;
f = matrix(Nfreqs,1);
lambda_plot = matrix(Nfreqs,1);
for i = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9)*(i-1)/(Nfreqs-1);
    f(i,1) = c/lambda_i;
    lambda_plot(i,1) = lambda_i*1e6;
end

d = [0; 50e-7; 0]; # air / anisotropic slab / air

# 9-component diagonal tensor format (row-major order)
n = matrix(N_layers, Nfreqs, 9);

# Incidence medium
n(1, :, 1) = 1;
n(1, :, 5) = 1;
n(1, :, 9) = 1;

# Anisotropic layer
n(2, :, 1) = 2.1;   # n11 (nx)
n(2, :, 5) = 2.1;   # n22 (ny)
n(2, :, 9) = 2.5;   # n33 (nz)
# Off-diagonal components are zero by default

# Substrate medium
n(3, :, 1) = 1;
n(3, :, 5) = 1;
n(3, :, 9) = 1;

# For uniaxial (nx=ny), 3-component format [nx, ny, nz] can also be used:
# n = matrix(N_layers, Nfreqs, 3);
# n(1, :, :) = [1, 1, 1];
# n(2, :, :) = [2.1, 2.1, 2.5];
# n(3, :, :) = [1, 1, 1];

RT = stackrt(n, d, f);

figure;
plot(lambda_plot, RT.Rs, 'r-', lambda_plot, RT.Rp, 'g-', lambda_plot, RT.Ts, 'b-', lambda_plot, RT.Tp, 'k-');
legend('Rs','Rp','Ts','Tp');
```

**See also**
[`stackfield`](stackfield.md)
