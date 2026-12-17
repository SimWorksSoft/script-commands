---
title: Built-in Functions
description: Introduces the built-in functions for far-field analysis, far-field angular spectrum method, grating analysis, Stack solver, inverse design, chromaticity, and mode overlap.
keywords: Built-in Functions,Script Functions,Far-field analysis,Grating analysis,Stack solver,Inverse design,Chromaticity,Overlap
businessId: Script-Commands_built-in-functions
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: built-in-functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# Built-in Functions

## far-field analysis

The far field functions involve `farfieldeql`, `farfieldeql2d` and `farfieldeqlprepareneardata`, which can be conveniently used to implement far field projection in different physical situations.

- [`farfieldeqlprepareneardata`](farfieldeqlprepareneardata.md)
- [`farfieldeql`](farfieldeql.md)
- [`farfieldeql2d`](farfieldeql2d.md)

## far-field angular spectrum method

The far-field angular spectrum method functions involve `farfieldas` and `farfieldpolar`, which can quickly obtain the far field projection in Cartesian and spherical coordinate systems.
- [`farfieldas`](farfieldas.md)
- [`farfieldpolar`](farfieldpolar.md)
- [`farfield2dintegrate`](farfield2dintegrate.md)

## grating analysis

The grating functions involve `grating`, `gratingvector`, `gratingpolar`, `gratingorder`, `gratingperiod`, `gratingu` and `gratingordercount`, which can be conveniently used to calculate the far-field from a periodic grating structure.
If your structure is not periodic, see the far-field analysis.

- [`grating`](grating.md)
- [`gratingvector`](gratingvector.md)
- [`gratingpolar`](gratingpolar.md)
- [`gratingorder`](gratingorder.md)
- [`gratingu`](gratingu.md)
- [`gratingperiod`](gratingperiod.md)
- [`gratingordercount`](gratingordercount.md)

## Stack solver

The Stack solver functions include `stackrt`, `stackfield`, `stackdipole`, and `stackpurcell`.  
`stackrt` and `stackfield` are based on the transfer matrix method (TMM) for analyzing one-dimensional multilayer thin-film structures.  
In this method, each layer is represented by a transfer matrix, which depends on the layer's refractive index, thickness, and the incident angle.  
The overall transfer matrix is obtained by multiplying the matrices of all layers.  
Based on this overall matrix, `stackrt` calculates the reflectance and transmittance, while `stackfield` calculates the internal electric and magnetic field distributions.  
`stackdipole` and `stackpurcell` analytically calculate dipole emission in unpatterned multilayer stacks (for example OLED microcavity studies): `stackdipole` returns angular radiance, luminance, and CIE 1931 tristimulus values; `stackpurcell` returns the Purcell factor and far-field power density.  
The `stackrt` and `stackfield` functions support diagonal anisotropic layers or birefringent layers. `stackdipole` and `stackpurcell` support isotropic and z-birefringent ($n_x = n_y$) materials, coherent propagation, and lossless incoherent layers.

- [`stackrt`](stackrt.md)
- [`stackfield`](stackfield.md)
- [`stackdipole`](stackdipole.md)
- [`stackpurcell`](stackpurcell.md)

## Inverse Design

The inverse design functions support topology optimization workflows. The `topoparamsto*` functions map design parameters to material indices and gradients, and include the minimum feature size constraint; `peaks` generates topographic maps, and `focusingfield` returns the focusing field.


- [`topoparamstoindex`](topoparamstoindex.md)
- [`topoparamstogradient`](topoparamstogradient.md)
- [`topoparamstominfeaturesizeindicator`](topoparamstominfeaturesizeindicator.md)
- [`topoparamstominfeaturegradient`](topoparamstominfeaturegradient.md)
- [`peaks`](peaks.md)
- [`focusingfield`](focusingfield.md)

## chromaticity

The chromaticity functions involve `chromatchfun`, `chromatch`, `chromatchxy`, `chromatchuv`, `lightsource`, and `chromaspacexy`. Given the spectrum, the location in color space can be computed through the above functions. For instance, the spectrum under the test is shown below: 

```msf
# create a dummy spectrum
lambda=linspace(380,700,1000); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2);

# show spectrum
figure;
plot(lambda, spectrum);
xlabel('lambda (nm)');
ylabel('spectrum');
title('spectrum');

```
spectrum:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromaticity_example_20241223.png)

This spectrum is frequently used in the example part of chromaticity functions introduction.


- [`chromatchfun`](chromatchfun.md)
- [`chromatch`](chromatch.md)
- [`chromatchxy`](chromatchxy.md)
- [`chromatchuv`](chromatchuv.md)
- [`lightsource`](lightsource.md)
- [`chromaspacexy`](chromaspacexy.md)

## overlap

In the FDE solver, users can calculate the overlap integral and power coupling between two modes through the _Mode Workspace_ window and _Overlap_ window. The overlap integral is defined as:

$$ \text{overlap} = \left| \text{Re} \left[ \frac{\left( \int \mathbf{E_1} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right) \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{1}}  d\mathbf{S} \right)}{\int \mathbf{E_1} \times \mathbf{H^{*}_{1}}  d\mathbf{S}} \right] \cdot \frac{1}{\text{Re} \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right)} \right| $$

This value quantifies the spatial mode matching between two optical modes. The script provides two functions: `overlap` for directly computing the overlap between two specified modes, and `bestoverlap` for finding the mode that best matches a target mode.

- [`overlap`](overlap.md)
- [`bestoverlap`](bestoverlap.md)
