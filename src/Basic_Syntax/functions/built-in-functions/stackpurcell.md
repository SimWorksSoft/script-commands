---
title: stackpurcell
description: Analytically calculates the Purcell factor and far-field emitted power density for electric dipoles in an isotropic or z-birefringent planar multilayer stack....
keywords: stackpurcell,Functions,函数
businessId: Script-Commands_stackpurcell
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackpurcell

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Analytically calculates the Purcell factor and far-field emitted power density for electric dipoles in an isotropic or z-birefringent planar multilayer stack. Use this function to study how stack geometry affects quantum efficiency and extraction efficiency separately; use `stackdipole` when luminance, radiance, and color (CIE tristimulus) are required.

`stackpurcell` supports only isotropic or z-birefringent materials ($n_x = n_y$), coherent propagation, and lossless incoherent layers. Lossy incoherent layers are not supported.

**Syntax**

| Code | Function |
|:---|:---|
| `result = stackpurcell(n, d, f, z);` | Calculates Purcell factor and power density with default optional arguments. |
| `result = stackpurcell(n, d, f, z, orientation, res);` | Calculates with all positional optional arguments. |
| `result = stackpurcell(n, d, f, z, options);` | Calculates with optional arguments passed in a structure. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | Refractive indices of each layer. Isotropic non-dispersive: Nlayers vector / Nlayers $\times$ 1. Isotropic dispersive: Nlayers $\times$ Nfreqs. z-birefringent non-dispersive: Nlayers $\times$ 3 ordered $[n_x, n_y, n_z]$. z-birefringent dispersive: Nlayers $\times$ Nfreqs $\times$ 3. Only diagonal z-birefringence is supported, so $n_x = n_y$ is required. Passive loss uses $\mathrm{Im}(n) \geq 0$. |
| `d` | vector | | Nlayers real, non-negative layer thicknesses in meters. |
| `f` | vector | | Positive real frequency vector in Hz. |
| `z` | scalar or vector | | Dipole position(s) in meters, measured from the bottom of the finite stack. A dipole must lie strictly inside a positive-thickness layer. |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`, `"vert"`/`"vertical"`, or `"horz"`/`"horizontal"`. A scalar string applies to all dipoles; a cell of strings may provide one entry per dipole. |
| `res` | scalar | 1000 | Positive scalar output resolution. Fractional values are truncated toward zero. The generated grid is $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ degrees, so 90° is excluded. |
| `options` | structure | | Supported fields: `orientation`, `res`, `theta`, `incoherent_propagation`. `theta` is in degrees and must satisfy $0 \leq \theta < 90$. `incoherent_propagation` uses one 0/1 flag per layer. Lossless incoherent layers are supported; lossy incoherent layers are not. |

The output `result` contains two matrixdatasets:

| Output | Description |
|:---|:---|
| `result.power` | matrixdataset with parameters dipole/`z` and frequency/`lambda`. Attribute: `purcell_factor` of size Ndipoles $\times$ Nfreqs (ratio of dipole power to source power; decay-rate enhancement in the multilayer environment). |
| `result.density` | matrixdataset with parameters `theta`, dipole/`z`, and frequency/`lambda`. Attributes: `upward`, `downward`, `upward_into_air`, `downward_into_air`. Each attribute has size Ntheta $\times$ Ndipoles $\times$ Nfreqs and is normalized power per steradian. |

**Example**

```msf
clear;
clc;
c = 299792458;

n = [1; 1.7; 1.8; 1.7; 1];
d = [0; 100e-9; 50e-9; 100e-9; 0];

Nfreqs = 21;
f = matrix(Nfreqs, 1);
for i = 1:Nfreqs
    lambda_i = 450e-9 + (650e-9 - 450e-9) * (i - 1) / (Nfreqs - 1);
    f(i, 1) = c / lambda_i;
end

# dipoles swept through the middle (active) layer
z0 = d(2);
z1 = d(2) + d(3);
Nz = 11;
z = matrix(Nz, 1);
for i = 1:Nz
    z(i, 1) = z0 + (z1 - z0) * (i - 0.5) / Nz;
end

result = stackpurcell(n, d, f, z, "rand", 200);

# Purcell factor vs wavelength for the center dipole
i_center = ceil(Nz/2);
plot(result.power.lambda * 1e9, result.power.purcell_factor(i_center, :));
xlabel("wavelength (nm)");
ylabel("purcell factor");

# upward far-field power density at the first frequency
visualize(result.density);
```

**See also**
[`stackdipole`](stackdipole.md)
