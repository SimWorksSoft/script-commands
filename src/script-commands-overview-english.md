---
title: Script Commands Overview
description: Summarizes the script commands of SimWorks Finite Difference Solutions and SimWorks Interconnect. Scripting is the built-in programming language for writing modeling, simulation, analysis, and plotting as reproducible code. Browse by functional category, or jump to the Alphabetical List to look up a command by name.
keywords: Script commands,SimWorks Finite Difference Solutions,SimWorks Interconnect,Script function library,Category index
businessId: Script-Commands_script-commands-overview
language: en-US
sort:
published: true
date: 2023-08-23T03:21:28.789Z
tags: Script
editor: markdown
dateCreated: 2023-04-11T01:55:45.825Z
---

# Script Commands Overview

**This page summarizes the script functions of SimWorks Finite Difference Solutions and SimWorks Interconnect.**

Scripting is the built-in programming language used to write the full workflow of modeling, simulation, analysis, and plotting as reproducible code.

Browse by category below, or see the full [Alphabetical List](alphabetical-list.md).

## Basic Syntax

Basic syntax covers variables and constants, data input and output, program control flow, basic operations, functions, and mathematical calculations. Commands in each subcategory are listed below.

### [Script Variables](Basic_Syntax/script-variables/script-variables-overview.md)

Definitions of script variables and usage instructions, including the creation of numbers, strings, structs, datasets, etc., and related commands.

<div class="cmd-index" data-cmd-index>

[`addattribute`](Basic_Syntax/script-variables/addattribute.md) [`addparameter`](Basic_Syntax/script-variables/addparameter.md) [`cell`](Basic_Syntax/script-variables/cell.md) [`characters`](Basic_Syntax/script-variables/characters.md) [`constants`](Basic_Syntax/script-variables/constants.md) [`getglobalvariable`](Basic_Syntax/script-variables/getglobalvariable.md) [`global`](Basic_Syntax/script-variables/global.md) [`local`](Basic_Syntax/script-variables/local.md) [`matrix`](Basic_Syntax/script-variables/matrix.md) [`matrixdataset`](Basic_Syntax/script-variables/matrixdataset.md) [`members`](Basic_Syntax/script-variables/members.md) [`num2str`](Basic_Syntax/script-variables/num2str.md) [`number`](Basic_Syntax/script-variables/number.md) [`rectilineardataset`](Basic_Syntax/script-variables/rectilineardataset.md) [`rmfield`](Basic_Syntax/script-variables/rmfield.md) [`setparameterunit`](Basic_Syntax/script-variables/setparameterunit.md) [`str2num`](Basic_Syntax/script-variables/str2num.md) [`string`](Basic_Syntax/script-variables/string.md) [`struct`](Basic_Syntax/script-variables/struct.md) [`unstructureddataset`](Basic_Syntax/script-variables/unstructureddataset.md)

</div>

### [Data Input and Output](Basic_Syntax/data-input-and-output/data-input-and-output-overview.md)

Script initialization, saving, importing, and exporting data.

<div class="cmd-index" data-cmd-index>

[`clc`](Basic_Syntax/data-input-and-output/clc.md) [`clear`](Basic_Syntax/data-input-and-output/clear.md) [`clearall`](Basic_Syntax/data-input-and-output/clearall.md) [`clearallglobalvariable`](Basic_Syntax/data-input-and-output/clearallglobalvariable.md) [`clearglobalvariable`](Basic_Syntax/data-input-and-output/clearglobalvariable.md) [`delete`](Basic_Syntax/data-input-and-output/delete.md) [`deleteall`](Basic_Syntax/data-input-and-output/deleteall.md) [`exportsweep`](Basic_Syntax/data-input-and-output/exportsweep.md) [`fclose`](Basic_Syntax/data-input-and-output/fclose.md) [`fopen`](Basic_Syntax/data-input-and-output/fopen.md) [`format`](Basic_Syntax/data-input-and-output/format.md) [`fprintf`](Basic_Syntax/data-input-and-output/fprintf.md) [`fread`](Basic_Syntax/data-input-and-output/fread.md) [`fwrite`](Basic_Syntax/data-input-and-output/fwrite.md) [`load`](Basic_Syntax/data-input-and-output/load.md) [`loadascii`](Basic_Syntax/data-input-and-output/loadascii.md) [`loaddatafile`](Basic_Syntax/data-input-and-output/loaddatafile.md) [`loadh5file`](Basic_Syntax/data-input-and-output/loadh5file.md) [`loadmatlabmatfile`](Basic_Syntax/data-input-and-output/loadmatlabmatfile.md) [`loadproject`](Basic_Syntax/data-input-and-output/loadproject.md) [`newproject`](Basic_Syntax/data-input-and-output/newproject.md) [`printf`](Basic_Syntax/data-input-and-output/printf.md) [`readascii`](Basic_Syntax/data-input-and-output/readascii.md) [`readb`](Basic_Syntax/data-input-and-output/readb.md) [`readgraph`](Basic_Syntax/data-input-and-output/readgraph.md) [`readm`](Basic_Syntax/data-input-and-output/readm.md) [`save`](Basic_Syntax/data-input-and-output/save.md) [`saveascii`](Basic_Syntax/data-input-and-output/saveascii.md) [`savedatafile`](Basic_Syntax/data-input-and-output/savedatafile.md) [`saveh5file`](Basic_Syntax/data-input-and-output/saveh5file.md) [`savematlabmatfile`](Basic_Syntax/data-input-and-output/savematlabmatfile.md) [`saveproject`](Basic_Syntax/data-input-and-output/saveproject.md) [`sprintf`](Basic_Syntax/data-input-and-output/sprintf.md) [`spwrite`](Basic_Syntax/data-input-and-output/spwrite.md) [`write`](Basic_Syntax/data-input-and-output/write.md) [`writeascii`](Basic_Syntax/data-input-and-output/writeascii.md) [`writem`](Basic_Syntax/data-input-and-output/writem.md)

</div>

### [Program Control Flow](Basic_Syntax/program-control-flow/program-control-flow-overview.md)

Functions used to implement flow control structures such as branch structure and loop structure.

<div class="cmd-index" data-cmd-index>

[`and`](Basic_Syntax/program-control-flow/and.md) [`break`](Basic_Syntax/program-control-flow/break.md) [`continue`](Basic_Syntax/program-control-flow/continue.md) [`false`](Basic_Syntax/program-control-flow/false.md) [`for`](Basic_Syntax/program-control-flow/for.md) [`if`](Basic_Syntax/program-control-flow/if.md) [`or`](Basic_Syntax/program-control-flow/or.md) [`true`](Basic_Syntax/program-control-flow/true.md) [`while`](Basic_Syntax/program-control-flow/while.md)

</div>

### [Basic Operations](Basic_Syntax/basic-operations/basic-operations-overview.md)

Various operations on variables and files such as querying the type and members of a variable, and switching workpath.

<div class="cmd-index" data-cmd-index>

[`almostequal`](Basic_Syntax/basic-operations/almostequal.md) [`cd`](Basic_Syntax/basic-operations/cd.md) [`changeworkpath`](Basic_Syntax/basic-operations/changeworkpath.md) [`class`](Basic_Syntax/basic-operations/class.md) [`diary`](Basic_Syntax/basic-operations/diary.md) [`disp`](Basic_Syntax/basic-operations/disp.md) [`entinfo`](Basic_Syntax/basic-operations/entinfo.md) [`error`](Basic_Syntax/basic-operations/error.md) [`eval`](Basic_Syntax/basic-operations/eval.md) [`exist`](Basic_Syntax/basic-operations/exist.md) [`find`](Basic_Syntax/basic-operations/find.md) [`findnearest`](Basic_Syntax/basic-operations/findnearest.md) [`findstr`](Basic_Syntax/basic-operations/findstr.md) [`finite`](Basic_Syntax/basic-operations/finite.md) [`fseek`](Basic_Syntax/basic-operations/fseek.md) [`getenv`](Basic_Syntax/basic-operations/getenv.md) [`getline`](Basic_Syntax/basic-operations/getline.md) [`isempty`](Basic_Syntax/basic-operations/isempty.md) [`isfield`](Basic_Syntax/basic-operations/isfield.md) [`isinf`](Basic_Syntax/basic-operations/isinf.md) [`isnan`](Basic_Syntax/basic-operations/isnan.md) [`isreal`](Basic_Syntax/basic-operations/isreal.md) [`issymm`](Basic_Syntax/basic-operations/issymm.md) [`members`](Basic_Syntax/script-variables/members.md) [`putenv`](Basic_Syntax/basic-operations/putenv.md) [`rmfield`](Basic_Syntax/script-variables/rmfield.md) [`setstr`](Basic_Syntax/basic-operations/setstr.md) [`show`](Basic_Syntax/basic-operations/show.md) [`strsplt`](Basic_Syntax/basic-operations/strsplt.md) [`strtod`](Basic_Syntax/basic-operations/strtod.md) [`strtol`](Basic_Syntax/basic-operations/strtol.md) [`system`](Basic_Syntax/basic-operations/system.md) [`tic`](Basic_Syntax/basic-operations/tic.md) [`tmpnam`](Basic_Syntax/basic-operations/tmpnam.md) [`toc`](Basic_Syntax/basic-operations/toc.md) [`type`](Basic_Syntax/basic-operations/type.md) [`what`](Basic_Syntax/basic-operations/what.md) [`who`](Basic_Syntax/basic-operations/who.md) [`whos`](Basic_Syntax/basic-operations/whos.md)

</div>

### [Functions](Basic_Syntax/functions/functions-overview.md)

Use and description of user functions, as well as the introductions of the functions for far field analysis and chromaticity analysis.

<div class="cmd-index" data-cmd-index>

[`bestoverlap`](Basic_Syntax/functions/built-in-functions/bestoverlap.md) [`chromaspacexy`](Basic_Syntax/functions/built-in-functions/chromaspacexy.md) [`chromatch`](Basic_Syntax/functions/built-in-functions/chromatch.md) [`chromatchfun`](Basic_Syntax/functions/built-in-functions/chromatchfun.md) [`chromatchuv`](Basic_Syntax/functions/built-in-functions/chromatchuv.md) [`chromatchxy`](Basic_Syntax/functions/built-in-functions/chromatchxy.md) [`clearfunctions`](Basic_Syntax/functions/clearfunctions.md) [`farfield2dintegrate`](Basic_Syntax/functions/built-in-functions/farfield2dintegrate.md) [`farfieldas`](Basic_Syntax/functions/built-in-functions/farfieldas.md) [`farfieldeql`](Basic_Syntax/functions/built-in-functions/farfieldeql.md) [`farfieldeql2d`](Basic_Syntax/functions/built-in-functions/farfieldeql2d.md) [`farfieldeqlprepareneardata`](Basic_Syntax/functions/built-in-functions/farfieldeqlprepareneardata.md) [`farfieldpolar`](Basic_Syntax/functions/built-in-functions/farfieldpolar.md) [`focusingfield`](Basic_Syntax/functions/built-in-functions/focusingfield.md) [`grating`](Basic_Syntax/functions/built-in-functions/grating.md) [`gratingorder`](Basic_Syntax/functions/built-in-functions/gratingorder.md) [`gratingordercount`](Basic_Syntax/functions/built-in-functions/gratingordercount.md) [`gratingperiod`](Basic_Syntax/functions/built-in-functions/gratingperiod.md) [`gratingpolar`](Basic_Syntax/functions/built-in-functions/gratingpolar.md) [`gratingu`](Basic_Syntax/functions/built-in-functions/gratingu.md) [`gratingvector`](Basic_Syntax/functions/built-in-functions/gratingvector.md) [`lightsource`](Basic_Syntax/functions/built-in-functions/lightsource.md) [`nargin`](Basic_Syntax/functions/nargin.md) [`nargout`](Basic_Syntax/functions/nargout.md) [`overlap`](Basic_Syntax/functions/built-in-functions/overlap.md) [`peaks`](Basic_Syntax/functions/built-in-functions/peaks.md) [`stackdipole`](Basic_Syntax/functions/built-in-functions/stackdipole.md) [`stackfield`](Basic_Syntax/functions/built-in-functions/stackfield.md) [`stackpurcell`](Basic_Syntax/functions/built-in-functions/stackpurcell.md) [`stackrt`](Basic_Syntax/functions/built-in-functions/stackrt.md) [`topoparamstogradient`](Basic_Syntax/functions/built-in-functions/topoparamstogradient.md) [`topoparamstoindex`](Basic_Syntax/functions/built-in-functions/topoparamstoindex.md) [`topoparamstominfeaturegradient`](Basic_Syntax/functions/built-in-functions/topoparamstominfeaturegradient.md) [`topoparamstominfeaturesizeindicator`](Basic_Syntax/functions/built-in-functions/topoparamstominfeaturesizeindicator.md)

</div>

### [Basic Maths](Basic_Syntax/basic-maths/basic-maths-overview.md)

Elementary functions including trigonometric, logarithmic, exponential and power functions, and basic mathematical operations such as calculating absolute value, getting real part or imaginary part.

<div class="cmd-index" data-cmd-index>

[`abs`](Basic_Syntax/basic-maths/abs.md) [`acos`](Basic_Syntax/basic-maths/acos.md) [`acosd`](Basic_Syntax/basic-maths/acosd.md) [`all`](Basic_Syntax/basic-maths/all.md) [`angle`](Basic_Syntax/basic-maths/angle.md) [`any`](Basic_Syntax/basic-maths/any.md) [`asin`](Basic_Syntax/basic-maths/asin.md) [`asind`](Basic_Syntax/basic-maths/asind.md) [`atan`](Basic_Syntax/basic-maths/atan.md) [`atan2`](Basic_Syntax/basic-maths/atan2.md) [`atan2d`](Basic_Syntax/basic-maths/atan2d.md) [`atand`](Basic_Syntax/basic-maths/atand.md) [`cart2cyl`](Basic_Syntax/basic-maths/cart2cyl.md) [`cart2sph`](Basic_Syntax/basic-maths/cart2sph.md) [`ceil`](Basic_Syntax/basic-maths/ceil.md) [`compan`](Basic_Syntax/basic-maths/compan.md) [`complement`](Basic_Syntax/basic-maths/complement.md) [`conj`](Basic_Syntax/basic-maths/conj.md) [`cos`](Basic_Syntax/basic-maths/cos.md) [`cosd`](Basic_Syntax/basic-maths/cosd.md) [`cross`](Basic_Syntax/basic-maths/cross.md) [`cumprod`](Basic_Syntax/basic-maths/cumprod.md) [`cumsum`](Basic_Syntax/basic-maths/cumsum.md) [`cyl2sph`](Basic_Syntax/basic-maths/cyl2sph.md) [`dot`](Basic_Syntax/basic-maths/dot.md) [`exp`](Basic_Syntax/basic-maths/exp.md) [`eye`](Basic_Syntax/basic-maths/eye.md) [`findpeaks`](Basic_Syntax/basic-maths/findpeaks.md) [`fix`](Basic_Syntax/basic-maths/fix.md) [`flip`](Basic_Syntax/basic-maths/flip.md) [`floor`](Basic_Syntax/basic-maths/floor.md) [`frexp`](Basic_Syntax/basic-maths/frexp.md) [`imag`](Basic_Syntax/basic-maths/imag.md) [`indexbyxy`](Basic_Syntax/basic-maths/indexbyxy.md) [`inf`](Basic_Syntax/basic-maths/inf.md) [`int`](Basic_Syntax/basic-maths/int.md) [`intersection`](Basic_Syntax/basic-maths/intersection.md) [`iscolumn`](Basic_Syntax/basic-maths/iscolumn.md) [`isrow`](Basic_Syntax/basic-maths/isrow.md) [`ldexp`](Basic_Syntax/basic-maths/ldexp.md) [`length`](Basic_Syntax/basic-maths/length.md) [`linspace`](Basic_Syntax/basic-maths/linspace.md) [`log`](Basic_Syntax/basic-maths/log.md) [`log10`](Basic_Syntax/basic-maths/log10.md) [`logspace`](Basic_Syntax/basic-maths/logspace.md) [`max`](Basic_Syntax/basic-maths/max.md) [`maxi`](Basic_Syntax/basic-maths/maxi.md) [`meshgrid`](Basic_Syntax/basic-maths/meshgrid.md) [`min`](Basic_Syntax/basic-maths/min.md) [`mini`](Basic_Syntax/basic-maths/mini.md) [`mod`](Basic_Syntax/basic-maths/mod.md) [`nan`](Basic_Syntax/basic-maths/nan.md) [`ndgrid`](Basic_Syntax/basic-maths/ndgrid.md) [`ones`](Basic_Syntax/basic-maths/ones.md) [`pow`](Basic_Syntax/basic-maths/pow.md) [`prod`](Basic_Syntax/basic-maths/prod.md) [`rand`](Basic_Syntax/basic-maths/rand.md) [`real`](Basic_Syntax/basic-maths/real.md) [`rem`](Basic_Syntax/basic-maths/rem.md) [`reshape`](Basic_Syntax/basic-maths/reshape.md) [`rot90`](Basic_Syntax/basic-maths/rot90.md) [`round`](Basic_Syntax/basic-maths/round.md) [`sign`](Basic_Syntax/basic-maths/sign.md) [`sin`](Basic_Syntax/basic-maths/sin.md) [`sind`](Basic_Syntax/basic-maths/sind.md) [`size`](Basic_Syntax/basic-maths/size.md) [`sizeof`](Basic_Syntax/basic-maths/sizeof.md) [`sort`](Basic_Syntax/basic-maths/sort.md) [`sort2`](Basic_Syntax/basic-maths/sort2.md) [`sph2cart`](Basic_Syntax/basic-maths/sph2cart.md) [`sqrt`](Basic_Syntax/basic-maths/sqrt.md) [`squeeze`](Basic_Syntax/basic-maths/squeeze.md) [`srand`](Basic_Syntax/basic-maths/srand.md) [`sum`](Basic_Syntax/basic-maths/sum.md) [`tan`](Basic_Syntax/basic-maths/tan.md) [`tand`](Basic_Syntax/basic-maths/tand.md) [`union`](Basic_Syntax/basic-maths/union.md) [`zeros`](Basic_Syntax/basic-maths/zeros.md)

</div>

### [Advanced Maths](Basic_Syntax/advanced-maths/advanced-maths-overview.md)

Functions used for advanced calculations such as differential and integral calculation, Fourier analysis, and interpolation.

<div class="cmd-index" data-cmd-index>

[`czt`](Basic_Syntax/advanced-maths/czt.md) [`czt1d`](Basic_Syntax/advanced-maths/czt1d.md) [`dft`](Basic_Syntax/advanced-maths/dft.md) [`diff`](Basic_Syntax/advanced-maths/diff.md) [`fft`](Basic_Syntax/advanced-maths/fft.md) [`fft2`](Basic_Syntax/advanced-maths/fft2.md) [`fftshift`](Basic_Syntax/advanced-maths/fftshift.md) [`fftw`](Basic_Syntax/advanced-maths/fftw.md) [`filter`](Basic_Syntax/advanced-maths/filter.md) [`ifft`](Basic_Syntax/advanced-maths/ifft.md) [`ifft2`](Basic_Syntax/advanced-maths/ifft2.md) [`integrate`](Basic_Syntax/advanced-maths/integrate.md) [`interp`](Basic_Syntax/advanced-maths/interp.md) [`pchip`](Basic_Syntax/advanced-maths/pchip.md)

</div>

### [Matrix Calculations](Basic_Syntax/matrix-calculations/matrix-calculations-overview.md)

Functions for basic matrix operations and solving matrix equations.

<div class="cmd-index" data-cmd-index>

[`backsub`](Basic_Syntax/matrix-calculations/backsub.md) [`balance`](Basic_Syntax/matrix-calculations/balance.md) [`chol`](Basic_Syntax/matrix-calculations/chol.md) [`det`](Basic_Syntax/matrix-calculations/det.md) [`diag`](Basic_Syntax/matrix-calculations/diag.md) [`eig`](Basic_Syntax/matrix-calculations/eig.md) [`factor`](Basic_Syntax/matrix-calculations/factor.md) [`full`](Basic_Syntax/matrix-calculations/full.md) [`hess`](Basic_Syntax/matrix-calculations/hess.md) [`inv`](Basic_Syntax/matrix-calculations/inv.md) [`lu`](Basic_Syntax/matrix-calculations/lu.md) [`lyap`](Basic_Syntax/matrix-calculations/lyap.md) [`mnorm`](Basic_Syntax/matrix-calculations/mnorm.md) [`norm`](Basic_Syntax/matrix-calculations/norm.md) [`ode`](Basic_Syntax/matrix-calculations/ode.md) [`permute`](Basic_Syntax/matrix-calculations/permute.md) [`pinv`](Basic_Syntax/matrix-calculations/pinv.md) [`poly`](Basic_Syntax/matrix-calculations/poly.md) [`qr`](Basic_Syntax/matrix-calculations/qr.md) [`rank`](Basic_Syntax/matrix-calculations/rank.md) [`rcond`](Basic_Syntax/matrix-calculations/rcond.md) [`schur`](Basic_Syntax/matrix-calculations/schur.md) [`solve`](Basic_Syntax/matrix-calculations/solve.md) [`sparse`](Basic_Syntax/matrix-calculations/sparse.md) [`spconvert`](Basic_Syntax/matrix-calculations/spconvert.md) [`svd`](Basic_Syntax/matrix-calculations/svd.md) [`sylv`](Basic_Syntax/matrix-calculations/sylv.md) [`symm`](Basic_Syntax/matrix-calculations/symm.md) [`trace`](Basic_Syntax/matrix-calculations/trace.md) [`tril`](Basic_Syntax/matrix-calculations/tril.md) [`triu`](Basic_Syntax/matrix-calculations/triu.md) [`vpnorm`](Basic_Syntax/matrix-calculations/vpnorm.md)

</div>

## [Getting Data](getting-data/getting-data-overview.md)

Functions for querying object properties and result data, checking whether desired data exists, and getting results from sources, monitors, or analysis groups.

<div class="cmd-index" data-cmd-index>

[`get`](getting-data/get.md) [`getattribute`](getting-data/getattribute.md) [`getcommands`](getting-data/getcommands.md) [`getdata`](getting-data/getdata.md) [`getdataset`](getting-data/getdataset.md) [`getdipolepower`](getting-data/getdipolepower.md) [`getelectric`](getting-data/getelectric.md) [`getemeanalysis`](getting-data/getemeanalysis.md) [`getemesweep`](getting-data/getemesweep.md) [`getmagnetic`](getting-data/getmagnetic.md) [`getnamed`](getting-data/getnamed.md) [`getnumber`](getting-data/getnumber.md) [`getparameter`](getting-data/getparameter.md) [`getparentdata`](getting-data/getparentdata.md) [`getports`](getting-data/getports.md) [`getprogrampath`](getting-data/getprogrampath.md) [`getrawdata`](getting-data/getrawdata.md) [`getrectangle`](getting-data/getrectangle.md) [`getresult`](getting-data/getresult.md) [`getresultdata`](getting-data/getresultdata.md) [`getsolverdata`](getting-data/getsolverdata.md) [`getsourceintensity`](getting-data/getsourceintensity.md) [`getsourcelist`](getting-data/getsourcelist.md) [`getsourcenorm`](getting-data/getsourcenorm.md) [`getsourcepower`](getting-data/getsourcepower.md) [`getsweepoptdata`](getting-data/getsweepoptdata.md) [`getunits`](getting-data/getunits.md) [`getworkpath`](getting-data/getworkpath.md) [`havedata`](getting-data/havedata.md) [`havesweepoptdata`](getting-data/havesweepoptdata.md) [`ishomogeneity`](getting-data/ishomogeneity.md) [`selectparent`](getting-data/selectparent.md)

</div>

## [Object Properties List](object-properties-list.md)

The properties that `get` returns and `set` accepts for every object type and every INTERCONNECT element, including the variants that depend on the solver dimension and on element options.

<div class="cmd-index" data-cmd-index>

[`Structures`](object-properties-list.md#structures) [`Groups`](object-properties-list.md#groups) [`Solvers and mesh`](object-properties-list.md#solvers-and-mesh) [`Sources`](object-properties-list.md#sources) [`Ports`](object-properties-list.md#ports) [`Monitors`](object-properties-list.md#monitors) [`Doping objects`](object-properties-list.md#doping-objects) [`Interconnect elements`](object-properties-list.md#interconnect-elements)

</div>

## [Setting Objects](setting-objects/setting-objects-overview.md)

Functions used to add, set, and operate objects, as well as add and set materials.

<div class="cmd-index" data-cmd-index>

[`add2dpolygon`](setting-objects/add2dpolygon.md) [`add2drect`](setting-objects/add2drect.md) [`addanalysisgroup`](setting-objects/addanalysisgroup.md) [`addarcwaveguide`](setting-objects/addarcwaveguide.md) [`addassemblygroup`](setting-objects/addassemblygroup.md) [`addcircle`](setting-objects/addcircle.md) [`addcirclering`](setting-objects/addcirclering.md) [`addcone`](setting-objects/addcone.md) [`adddipole`](setting-objects/adddipole.md) [`addelement`](setting-objects/addelement.md) [`addellipse`](setting-objects/addellipse.md) [`addellipsering`](setting-objects/addellipsering.md) [`addemeindex`](setting-objects/addemeindex.md) [`addemeport`](setting-objects/addemeport.md) [`addemeprofile`](setting-objects/addemeprofile.md) [`addequation`](setting-objects/addequation.md) [`addfieldmonitor`](setting-objects/addfieldmonitor.md) [`addgaussiansource`](setting-objects/addgaussiansource.md) [`addgroup`](setting-objects/addgroup.md) [`addimportgeneration`](setting-objects/addimportgeneration.md) [`addimportnk`](setting-objects/addimportnk.md) [`addimportsource`](setting-objects/addimportsource.md) [`addindexmonitor`](setting-objects/addindexmonitor.md) [`addlineartaper`](setting-objects/addlineartaper.md) [`addlinearwaveguide`](setting-objects/addlinearwaveguide.md) [`addmaterial`](setting-objects/addmaterial.md) [`addmodeport`](setting-objects/addmodeport.md) [`addmodesource`](setting-objects/addmodesource.md) [`addmonitor2dataset`](setting-objects/addmonitor2dataset.md) [`addobject`](setting-objects/addobject.md) [`addparametervariable`](setting-objects/addparametervariable.md) [`addphotoniccrystal`](setting-objects/addphotoniccrystal.md) [`addplanarsolid`](setting-objects/addplanarsolid.md) [`addplane`](setting-objects/addplane.md) [`addpoly`](setting-objects/addpoly.md) [`addportgroup`](setting-objects/addportgroup.md) [`addpowermonitor`](setting-objects/addpowermonitor.md) [`addpyramid`](setting-objects/addpyramid.md) [`addrect`](setting-objects/addrect.md) [`addresultvariable`](setting-objects/addresultvariable.md) [`addsector`](setting-objects/addsector.md) [`addsetupvariable`](setting-objects/addsetupvariable.md) [`addsidewallarc`](setting-objects/addsidewallarc.md) [`addsidewallbezier`](setting-objects/addsidewallbezier.md) [`addsidewalllinear`](setting-objects/addsidewalllinear.md) [`addsphere`](setting-objects/addsphere.md) [`addstructuregroup`](setting-objects/addstructuregroup.md) [`addsweep`](setting-objects/addsweep.md) [`addsweepparameter`](setting-objects/addsweepparameter.md) [`addsweepresult`](setting-objects/addsweepresult.md) [`addtfsf`](setting-objects/addtfsf.md) [`addtimemonitor`](setting-objects/addtimemonitor.md) [`addtogroup`](setting-objects/addtogroup.md) [`addtriangle`](setting-objects/addtriangle.md) [`addvertex`](setting-objects/addvertex.md) [`autoarrange`](setting-objects/autoarrange.md) [`connect`](setting-objects/connect.md) [`copy`](setting-objects/copy.md) [`createcompound`](setting-objects/createcompound.md) [`deletesweep`](setting-objects/deletesweep.md) [`delvertex`](setting-objects/delvertex.md) [`disable`](setting-objects/disable.md) [`disconnect`](setting-objects/disconnect.md) [`enable`](setting-objects/enable.md) [`flipelement`](setting-objects/flipelement.md) [`getmaterial`](setting-objects/getmaterial.md) [`getmaterialmodel`](setting-objects/getmaterialmodel.md) [`getsweep`](setting-objects/getsweep.md) [`importnk`](setting-objects/importnk.md) [`importnk2`](setting-objects/importnk2.md) [`insertsweep`](setting-objects/insertsweep.md) [`loadfullportmodes`](setting-objects/loadfullportmodes.md) [`pin`](setting-objects/pin.md) [`removeallportmodes`](setting-objects/removeallportmodes.md) [`removefromgroup`](setting-objects/removefromgroup.md) [`removesweepparameter`](setting-objects/removesweepparameter.md) [`removesweepresult`](setting-objects/removesweepresult.md) [`rotateelement`](setting-objects/rotateelement.md) [`select`](setting-objects/select.md) [`selectall`](setting-objects/selectall.md) [`selectpartial`](setting-objects/selectpartial.md) [`set`](setting-objects/set.md) [`setemeanalysis`](setting-objects/setemeanalysis.md) [`setexpression`](setting-objects/setexpression.md) [`setmaterial`](setting-objects/setmaterial.md) [`setnamed`](setting-objects/setnamed.md) [`setposition`](setting-objects/setposition.md) [`setrectangle`](setting-objects/setrectangle.md) [`setsourcesignal`](setting-objects/setsourcesignal.md) [`setsweep`](setting-objects/setsweep.md) [`shiftselect`](setting-objects/shiftselect.md) [`shiftselectpartial`](setting-objects/shiftselectpartial.md) [`switchtobackview`](setting-objects/switchtobackview.md) [`switchtobottomview`](setting-objects/switchtobottomview.md) [`switchtofrontview`](setting-objects/switchtofrontview.md) [`switchtoleftview`](setting-objects/switchtoleftview.md) [`switchtorightview`](setting-objects/switchtorightview.md) [`switchtotopview`](setting-objects/switchtotopview.md) [`switchtoXYview`](setting-objects/switchtoxyview.md) [`switchtoZXview`](setting-objects/switchtozxview.md) [`switchtoZYview`](setting-objects/switchtozyview.md) [`unpin`](setting-objects/unpin.md) [`unselectall`](setting-objects/unselectall.md) [`updateindexmonitor`](setting-objects/updateindexmonitor.md)

</div>

## [Simulation](simulation/simulation-overview.md)

Functions mainly used to set simulation parameters and control the running of a project.

<div class="cmd-index" data-cmd-index>

[`addeme`](simulation/addeme.md) [`addfdcharge`](simulation/addfdcharge.md) [`addfde`](simulation/addfde.md) [`addfdfd`](simulation/addfdfd.md) [`addfdtd`](simulation/addfdtd.md) [`addjob`](simulation/addjob.md) [`addmesh`](simulation/addmesh.md) [`addrcwa`](simulation/addrcwa.md) [`clearjobs`](simulation/clearjobs.md) [`emepropagate`](simulation/emepropagate.md) [`emesweep`](simulation/emesweep.md) [`getresourceinfo`](simulation/getresourceinfo.md) [`listjobs`](simulation/listjobs.md) [`run`](simulation/run.md) [`runanalysis`](simulation/runanalysis.md) [`runjobs`](simulation/runjobs.md) [`runsetup`](simulation/runsetup.md) [`runsweep`](simulation/runsweep.md) [`solvemode`](simulation/solvemode.md) [`switchtodesign`](simulation/switchtodesign.md) [`switchtorun`](simulation/switchtorun.md)

</div>

## [Data Visualization](data-visualization/data-visualization-overview.md)

Script commands including different plot functions and graphics formatting commands.

<div class="cmd-index" data-cmd-index>

[`add2visualizer`](data-visualization/add2visualizer.md) [`close`](data-visualization/close.md) [`closeall`](data-visualization/closeall.md) [`figure`](data-visualization/figure.md) [`holdoff`](data-visualization/holdoff.md) [`holdon`](data-visualization/holdon.md) [`image`](data-visualization/image.md) [`legend`](data-visualization/legend.md) [`mesh`](data-visualization/mesh.md) [`plot`](data-visualization/plot.md) [`plotyy`](data-visualization/plotyy.md) [`polar`](data-visualization/polar.md) [`rlim`](data-visualization/rlim.md) [`smithchart`](data-visualization/smithchart.md) [`subplot`](data-visualization/subplot.md) [`surf`](data-visualization/surf.md) [`surfsph`](data-visualization/surfsph.md) [`thetalim`](data-visualization/thetalim.md) [`title`](data-visualization/title.md) [`vectorplot`](data-visualization/vectorplot.md) [`visualize`](data-visualization/visualize.md) [`xlabel`](data-visualization/xlabel.md) [`xlim`](data-visualization/xlim.md) [`y2lim`](data-visualization/y2lim.md) [`ylabel`](data-visualization/ylabel.md) [`ylabel2`](data-visualization/ylabel2.md) [`ylim`](data-visualization/ylim.md) [`zlabel`](data-visualization/zlabel.md)

</div>

## [Miscellaneous](miscellaneous/miscellaneous-overview.md)

Various operations in the workspace: in the script workspace, users can perform basic operations such as printing and drawing on existing variables through the GUI.

<div class="cmd-index" data-cmd-index>

[`print`](miscellaneous/print.md)

</div>
