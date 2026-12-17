---
title: stackdipole
description: Analytically calculates angular radiance, luminance, and CIE 1931 tristimulus values for electric dipoles in an isotropic or z-birefringent planar multilayer...
keywords: stackdipole,Functions,函数
businessId: Script-Commands_stackdipole
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackdipole

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Analytically calculates angular radiance, luminance, and CIE 1931 tristimulus values for electric dipoles in an isotropic or z-birefringent planar multilayer stack. For unpatterned 1D stacks this approach is much more efficient than full-vector FDTD simulations.

**Syntax**

| Code | Function |
|:---|:---|
| `result = stackdipole(n, d, f, z, dipole_spec);` | Calculates dipole emission with default optional arguments. |
| `result = stackdipole(n, d, f, z, dipole_spec, orientation, res, direction, ef, st, rd);` | Calculates dipole emission with all positional optional arguments. |
| `result = stackdipole(n, d, f, z, dipole_spec, options);` | Calculates dipole emission with optional arguments passed in a structure. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array | | Refractive indices of each layer. Isotropic non-dispersive: Nlayers $\times$ 1 (or a scalar when Nlayers $= 1$). Isotropic dispersive: Nlayers $\times$ Nfreqs. z-birefringent non-dispersive: Nlayers $\times$ 3 with components $[n_x, n_y, n_z]$. z-birefringent dispersive: Nlayers $\times$ Nfreqs $\times$ 3. Only z birefringence is supported, so $n_x = n_y$ is required. Compatibility note: when Nfreqs $= 3$, an Nlayers $\times$ 3 input is shape-ambiguous with isotropic-dispersive data; the same content-assisted rule as `stackfield` is used — if every layer satisfies $n_x \approx n_y$ within the anisotropy tolerance, interpret as static z-birefringent $\times$3; otherwise interpret as legacy isotropic dispersive data across three frequency points. |
| `d` | vector or scalar | | Layer thicknesses in meters (Nlayers column vector). A scalar `d` is broadcast to all layers defined by a valid `n` layout. |
| `f` | vector | | Positive, strictly monotonic frequency vector in Hz. |
| `z` | scalar or vector | | Dipole position(s) measured from the stack bottom. Unit is in meters. |
| `dipole_spec` | vector or matrix | | Dipole spectrum treated as a power intensity distribution. One dipole: length Nfreqs. Multiple dipoles: Ndipoles $\times$ Nfreqs. |
| `orientation` | string or cell | `"rand"` | `"rand"`/`"random"`, `"vert"`/`"vertical"`, or `"horz"`/`"horizontal"`. A cell with one orientation string per dipole is also supported. |
| `res` | scalar | 1000 | Number of far-field angular samples. Fractional values are floored. Minimum accepted value: 1. The default grid is $\theta = 90 \times (0:\mathrm{res}-1)/\mathrm{res}$ degrees (90° excluded). |
| `direction` | scalar | 1 | Far-field half-space: `1` for upper output, `-1` for lower output. |
| `ef` | scalar or vector | 1 | Exciton formation ratio. Scalar or length Ndipoles. |
| `st` | scalar or vector | 0.25 | Singlet ratio. Scalar or length Ndipoles. |
| `rd` | scalar or vector | 1 | Relative radiative decay. Scalar or length Ndipoles. |
| `options` | structure | | Optional fields: `orientation`, `res`, `theta`, `direction`, `ef`, `st`, `rd`, `incoherent_propagation`. If `theta` is supplied, it specifies the output angular samples in degrees and must contain at least two angles, each in $[0, 90)$. `incoherent_propagation` is an Nlayers numeric 0/1 vector. Lossless isotropic and z-birefringent incoherent layers are supported; a dipole cannot be located inside an incoherent layer; lossy incoherent layers remain unsupported. |

The output `result` is a matrixdataset named `"Dipole emission"` containing the following results:

| Output | Description |
|:---|:---|
| `result.theta` | Emission angle parameter in degrees. |
| `result.radiance` | Angular radiance (W/steradian/m²). |
| `result.luminance` | Angular luminance (cd/m²). |
| `result.xtristimulus` | CIE 1931 X tristimulus. |
| `result.ytristimulus` | CIE 1931 Y tristimulus. |
| `result.ztristimulus` | CIE 1931 Z tristimulus. |

**Example**

```msf
clear;
clc;
c = 299792458;

# air / dielectric half-space
n = [1; 1.5];
d = [0; 1e-6];
f = c / 550e-9;
z = 0.5e-6;
spectrum = 1.0;
angular_res = 200;

result_rand = stackdipole(n, d, f, z, spectrum, "rand", angular_res);
result_vert = stackdipole(n, d, f, z, spectrum, "vert", angular_res);
result_horz = stackdipole(n, d, f, z, spectrum, "horz", angular_res);

plot(result_rand.theta, result_rand.radiance, "r-", ...
     result_vert.theta, result_vert.radiance, "g-", ...
     result_horz.theta, result_horz.radiance, "b-");
legend("rand", "vert", "horz");
xlabel("emission angle (degrees)");
ylabel("radiance (W/steradian/m^2)");

# options-struct form with custom angles
options.orientation = "rand";
options.theta = linspace(0, 30, 100);
result = stackdipole(n, d, f, z, spectrum, options);
```

**See also**
[`stackpurcell`](stackpurcell.md)
