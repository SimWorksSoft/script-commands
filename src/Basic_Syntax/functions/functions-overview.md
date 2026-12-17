---
title: Functions
description: The section introduces the function, including user-defined functions and advanced built-in analysis functions used to process the complicated physical problems.
keywords: User-defined function,Analysis function,Farfield,Farfieldeql,Function handle,Chromaticity,Chromaticity function,Chromatchuv 
businessId: Script-Commands_functions
language: en-US
sort:
published: true
date: 2024-03-04T08:43:58.799Z
tags: analysis_functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# Functions

**The section introduces the function, including user-defined functions and advanced built-in analysis functions used to process the complicated physical problems.**

## User functions

Script library allows users to define their own script functions to implement advanced operations conveniently and make code more reusable, maintainable, and understandable. Furthermore, script library also provides various useful operations on user-defined functions.

- [`user function`](user-function.md)
- [`nargin`](nargin.md)
- [`nargout`](nargout.md)
- [`clearfunctions`](clearfunctions.md)
- [`function handle`](function-handle.md)

## Built-in functions

### far-field analysis

The far field functions involve `farfieldeql`, `farfieldeql2d` and `farfieldeqlprepareneardata`, which can be conveniently used to implement far field projection in different physical situations.

- [`farfieldeqlprepareneardata`](built-in-functions/farfieldeqlprepareneardata.md)
- [`farfieldeql`](built-in-functions/farfieldeql.md)
- [`farfieldeql2d`](built-in-functions/farfieldeql2d.md)

### far-field angular spectrum method

The far-field angular spectrum method functions involve `farfieldas` and `farfieldpolar`, which can quickly obtain the far field projection in Cartesian and spherical coordinate systems.
- [`farfieldas`](built-in-functions/farfieldas.md)
- [`farfieldpolar`](built-in-functions/farfieldpolar.md)
- [`farfield2dintegrate`](built-in-functions/farfield2dintegrate.md)

### grating analysis

The grating functions involve `grating`, `gratingvector`, `gratingpolar`, `gratingorder`, `gratingperiod`, `gratingu` and `gratingordercount`, which can be conveniently used to calculate the far-field from a periodic grating structure.
If your structure is not periodic, see the far-field analysis.

- [`grating`](built-in-functions/grating.md)
- [`gratingvector`](built-in-functions/gratingvector.md)
- [`gratingpolar`](built-in-functions/gratingpolar.md)
- [`gratingorder`](built-in-functions/gratingorder.md)
- [`gratingu`](built-in-functions/gratingu.md)
- [`gratingperiod`](built-in-functions/gratingperiod.md)
- [`gratingordercount`](built-in-functions/gratingordercount.md)

### Stack solver

The Stack solver functions include `stackrt`, `stackfield`, `stackdipole`, and `stackpurcell`.  
`stackrt` and `stackfield` are based on the transfer matrix method (TMM) for analyzing one-dimensional multilayer thin-film structures.  
In this method, each layer is represented by a transfer matrix, which depends on the layer's refractive index, thickness, and the incident angle.  
The overall transfer matrix is obtained by multiplying the matrices of all layers.  
Based on this overall matrix, `stackrt` calculates the reflectance and transmittance, while `stackfield` calculates the internal electric and magnetic field distributions.  
`stackdipole` and `stackpurcell` analytically calculate dipole emission in unpatterned multilayer stacks (for example OLED microcavity studies): `stackdipole` returns angular radiance, luminance, and CIE 1931 tristimulus values; `stackpurcell` returns the Purcell factor and far-field power density.  
The `stackrt` and `stackfield` functions support diagonal anisotropic layers or birefringent layers. `stackdipole` and `stackpurcell` support isotropic and z-birefringent ($n_x = n_y$) materials, coherent propagation, and lossless incoherent layers.

- [`stackrt`](built-in-functions/stackrt.md)
- [`stackfield`](built-in-functions/stackfield.md)
- [`stackdipole`](built-in-functions/stackdipole.md)
- [`stackpurcell`](built-in-functions/stackpurcell.md)

### Inverse Design

The inverse design functions support topology optimization workflows. The `topoparamsto*` functions map design parameters to material indices and gradients, and include the minimum feature size constraint; `peaks` generates topographic maps, and `focusingfield` returns the focusing field.


- [`topoparamstoindex`](built-in-functions/topoparamstoindex.md)
- [`topoparamstogradient`](built-in-functions/topoparamstogradient.md)
- [`topoparamstominfeaturesizeindicator`](built-in-functions/topoparamstominfeaturesizeindicator.md)
- [`topoparamstominfeaturegradient`](built-in-functions/topoparamstominfeaturegradient.md)
- [`peaks`](built-in-functions/peaks.md)
- [`focusingfield`](built-in-functions/focusingfield.md)

### chromaticity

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


- [`chromatchfun`](built-in-functions/chromatchfun.md)
- [`chromatch`](built-in-functions/chromatch.md)
- [`chromatchxy`](built-in-functions/chromatchxy.md)
- [`chromatchuv`](built-in-functions/chromatchuv.md)
- [`lightsource`](built-in-functions/lightsource.md)
- [`chromaspacexy`](built-in-functions/chromaspacexy.md)

### overlap

In the FDE solver, users can calculate the overlap integral and power coupling between two modes through the _Mode Workspace_ window and _Overlap_ window. The overlap integral is defined as:

$$ \text{overlap} = \left| \text{Re} \left[ \frac{\left( \int \mathbf{E_1} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right) \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{1}}  d\mathbf{S} \right)}{\int \mathbf{E_1} \times \mathbf{H^{*}_{1}}  d\mathbf{S}} \right] \cdot \frac{1}{\text{Re} \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right)} \right| $$

This value quantifies the spatial mode matching between two optical modes. The script provides two functions: `overlap` for directly computing the overlap between two specified modes, and `bestoverlap` for finding the mode that best matches a target mode.

- [`overlap`](built-in-functions/overlap.md)
- [`bestoverlap`](built-in-functions/bestoverlap.md)
