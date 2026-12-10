---
title: Script Commands Overview
description: Summarizes the script commands of SimWorks Finite Difference Solutions and SimWorks Interconnect. Scripting is the built-in programming language for writing modeling, simulation, analysis, and plotting as reproducible code. Browse by functional category, or jump to the Alphabetical List to look up a command by name.
keywords: Script commands,SimWorks Finite Difference Solutions,SimWorks Interconnect,Script function library,Category index
businessId: Script-Commands_script-commands-overview
language: en-US
sort: 20
published: true
date: 2023-08-23T03:21:28.789Z
tags: Script
editor: markdown
dateCreated: 2023-04-11T01:55:45.825Z
---

**This page summarizes the script functions of SimWorks Finite Difference Solutions and SimWorks Interconnect.**

Scripting is the built-in programming language used to write the full workflow of modeling, simulation, analysis, and plotting as reproducible code.

Browse by category below, or see the full [Alphabetical List](alphabetical_list.md).

## Basic Syntax

Basic syntax covers variables and constants, data input and output, program control flow, basic operations, functions, and mathematical calculations. Commands in each subcategory are listed below.

### [Script Variables](Basic_Syntax/Data.md)

Definitions of script variables and usage instructions, including the creation of numbers, strings, structs, datasets, etc., and related commands.

<div class="cmd-index" data-cmd-index>

[`addattribute`](Basic_Syntax/Data.md#addattribute) [`addparameter`](Basic_Syntax/Data.md#addparameter) [`cell`](Basic_Syntax/Data.md#cell) [`characters`](Basic_Syntax/Data.md#characters) [`constants`](Basic_Syntax/Data.md#constants) [`getglobalvariable`](Basic_Syntax/Data.md#getglobalvariable) [`global`](Basic_Syntax/Data.md#global) [`local`](Basic_Syntax/Data.md#local) [`matrix`](Basic_Syntax/Data.md#matrix) [`matrixdataset`](Basic_Syntax/Data.md#matrixdataset) [`members`](Basic_Syntax/Data.md#members) [`num2str`](Basic_Syntax/Data.md#num2str) [`number`](Basic_Syntax/Data.md#number) [`rectilineardataset`](Basic_Syntax/Data.md#rectilineardataset) [`rmfield`](Basic_Syntax/Data.md#rmfield) [`setparameterunit`](Basic_Syntax/Data.md#setparameterunit) [`str2num`](Basic_Syntax/Data.md#str2num) [`string`](Basic_Syntax/Data.md#string) [`struct`](Basic_Syntax/Data.md#struct) [`unstructureddataset`](Basic_Syntax/Data.md#unstructureddataset)

</div>

### [Data Input and Output](Basic_Syntax/initialization_and_save.md)

Script initialization, saving, importing, and exporting data.

<div class="cmd-index" data-cmd-index>

[`clc`](Basic_Syntax/initialization_and_save.md#clc) [`clear`](Basic_Syntax/initialization_and_save.md#clear) [`clearall`](Basic_Syntax/initialization_and_save.md#clearall) [`clearallglobalvariable`](Basic_Syntax/initialization_and_save.md#clearallglobalvariable) [`clearglobalvariable`](Basic_Syntax/initialization_and_save.md#clearglobalvariable) [`delete`](Basic_Syntax/initialization_and_save.md#delete) [`deleteall`](Basic_Syntax/initialization_and_save.md#deleteall) [`exportsweep`](Basic_Syntax/initialization_and_save.md#exportsweep) [`fclose`](Basic_Syntax/initialization_and_save.md#fclose) [`fopen`](Basic_Syntax/initialization_and_save.md#fopen) [`format`](Basic_Syntax/initialization_and_save.md#format) [`fprintf`](Basic_Syntax/initialization_and_save.md#fprintf) [`fread`](Basic_Syntax/initialization_and_save.md#fread) [`fwrite`](Basic_Syntax/initialization_and_save.md#fwrite) [`load`](Basic_Syntax/initialization_and_save.md#load) [`loadascii`](Basic_Syntax/initialization_and_save.md#loadascii) [`loaddatafile`](Basic_Syntax/initialization_and_save.md#loaddatafile) [`loadh5file`](Basic_Syntax/initialization_and_save.md#loadh5file) [`loadmatlabmatfile`](Basic_Syntax/initialization_and_save.md#loadmatlabmatfile) [`loadproject`](Basic_Syntax/initialization_and_save.md#loadproject) [`newproject`](Basic_Syntax/initialization_and_save.md#newproject) [`printf`](Basic_Syntax/initialization_and_save.md#printf) [`readascii`](Basic_Syntax/initialization_and_save.md#readascii) [`readb`](Basic_Syntax/initialization_and_save.md#readb) [`readgraph`](Basic_Syntax/initialization_and_save.md#readgraph) [`readm`](Basic_Syntax/initialization_and_save.md#readm) [`save`](Basic_Syntax/initialization_and_save.md#save) [`saveascii`](Basic_Syntax/initialization_and_save.md#saveascii) [`savedatafile`](Basic_Syntax/initialization_and_save.md#savedatafile) [`saveh5file`](Basic_Syntax/initialization_and_save.md#saveh5file) [`savematlabmatfile`](Basic_Syntax/initialization_and_save.md#savematlabmatfile) [`saveproject`](Basic_Syntax/initialization_and_save.md#saveproject) [`sprintf`](Basic_Syntax/initialization_and_save.md#sprintf) [`spwrite`](Basic_Syntax/initialization_and_save.md#spwrite) [`write`](Basic_Syntax/initialization_and_save.md#write) [`writeascii`](Basic_Syntax/initialization_and_save.md#writeascii) [`writem`](Basic_Syntax/initialization_and_save.md#writem)

</div>

### [Program Control Flow](Basic_Syntax/program_control_flow.md)

Functions used to implement flow control structures such as branch structure and loop structure.

<div class="cmd-index" data-cmd-index>

[`and`](Basic_Syntax/program_control_flow.md#and) [`break`](Basic_Syntax/program_control_flow.md#break) [`continue`](Basic_Syntax/program_control_flow.md#continue) [`false`](Basic_Syntax/program_control_flow.md#false) [`for`](Basic_Syntax/program_control_flow.md#for) [`if`](Basic_Syntax/program_control_flow.md#if) [`or`](Basic_Syntax/program_control_flow.md#or) [`true`](Basic_Syntax/program_control_flow.md#true) [`while`](Basic_Syntax/program_control_flow.md#while)

</div>

### [Basic Operations](Basic_Syntax/basic_operations.md)

Various operations on variables and files such as querying the type and members of a variable, and switching workpath.

<div class="cmd-index" data-cmd-index>

[`almostequal`](Basic_Syntax/basic_operations.md#almostequal) [`cd`](Basic_Syntax/basic_operations.md#cd) [`changeworkpath`](Basic_Syntax/basic_operations.md#changeworkpath) [`class`](Basic_Syntax/basic_operations.md#class) [`diary`](Basic_Syntax/basic_operations.md#diary) [`disp`](Basic_Syntax/basic_operations.md#disp) [`entinfo`](Basic_Syntax/basic_operations.md#entinfo) [`error`](Basic_Syntax/basic_operations.md#error) [`eval`](Basic_Syntax/basic_operations.md#eval) [`exist`](Basic_Syntax/basic_operations.md#exist) [`find`](Basic_Syntax/basic_operations.md#find) [`findnearest`](Basic_Syntax/basic_operations.md#findnearest) [`findstr`](Basic_Syntax/basic_operations.md#findstr) [`finite`](Basic_Syntax/basic_operations.md#finite) [`fseek`](Basic_Syntax/basic_operations.md#fseek) [`getenv`](Basic_Syntax/basic_operations.md#getenv) [`getline`](Basic_Syntax/basic_operations.md#getline) [`isempty`](Basic_Syntax/basic_operations.md#isempty) [`isfield`](Basic_Syntax/basic_operations.md#isfield) [`isinf`](Basic_Syntax/basic_operations.md#isinf) [`isnan`](Basic_Syntax/basic_operations.md#isnan) [`isreal`](Basic_Syntax/basic_operations.md#isreal) [`issymm`](Basic_Syntax/basic_operations.md#issymm) [`members`](Basic_Syntax/basic_operations.md#members) [`putenv`](Basic_Syntax/basic_operations.md#putenv) [`rmfield`](Basic_Syntax/basic_operations.md#rmfield) [`setstr`](Basic_Syntax/basic_operations.md#setstr) [`show`](Basic_Syntax/basic_operations.md#show) [`strsplt`](Basic_Syntax/basic_operations.md#strsplt) [`strtod`](Basic_Syntax/basic_operations.md#strtod) [`strtol`](Basic_Syntax/basic_operations.md#strtol) [`system`](Basic_Syntax/basic_operations.md#system) [`tic`](Basic_Syntax/basic_operations.md#tic) [`tmpnam`](Basic_Syntax/basic_operations.md#tmpnam) [`toc`](Basic_Syntax/basic_operations.md#toc) [`type`](Basic_Syntax/basic_operations.md#type) [`what`](Basic_Syntax/basic_operations.md#what) [`who`](Basic_Syntax/basic_operations.md#who) [`whos`](Basic_Syntax/basic_operations.md#whos)

</div>

### [Functions](Basic_Syntax/Functions.md)

Use and description of user functions, as well as the introductions of the functions for far field analysis and chromaticity analysis.

<div class="cmd-index" data-cmd-index>

[`bestoverlap`](Basic_Syntax/Functions.md#bestoverlap) [`chromaspacexy`](Basic_Syntax/Functions.md#chromaspacexy) [`chromatch`](Basic_Syntax/Functions.md#chromatch) [`chromatchfun`](Basic_Syntax/Functions.md#chromatchfun) [`chromatchuv`](Basic_Syntax/Functions.md#chromatchuv) [`chromatchxy`](Basic_Syntax/Functions.md#chromatchxy) [`chromaticity`](Basic_Syntax/Functions.md#chromaticity) [`clearfunctions`](Basic_Syntax/Functions.md#clearfunctions) [`farfield2dintegrate`](Basic_Syntax/Functions.md#farfield2dintegrate) [`farfieldas`](Basic_Syntax/Functions.md#farfieldas) [`farfieldeql`](Basic_Syntax/Functions.md#farfieldeql) [`farfieldeql2d`](Basic_Syntax/Functions.md#farfieldeql2d) [`farfieldeqlprepareneardata`](Basic_Syntax/Functions.md#farfieldeqlprepareneardata) [`farfieldpolar`](Basic_Syntax/Functions.md#farfieldpolar) [`focusingfield`](Basic_Syntax/Functions.md#focusingfield) [`grating`](Basic_Syntax/Functions.md#grating) [`gratingorder`](Basic_Syntax/Functions.md#gratingorder) [`gratingordercount`](Basic_Syntax/Functions.md#gratingordercount) [`gratingperiod`](Basic_Syntax/Functions.md#gratingperiod) [`gratingpolar`](Basic_Syntax/Functions.md#gratingpolar) [`gratingu`](Basic_Syntax/Functions.md#gratingu) [`gratingvector`](Basic_Syntax/Functions.md#gratingvector) [`lightsource`](Basic_Syntax/Functions.md#lightsource) [`nargin`](Basic_Syntax/Functions.md#nargin) [`nargout`](Basic_Syntax/Functions.md#nargout) [`overlap`](Basic_Syntax/Functions.md#overlap) [`peaks`](Basic_Syntax/Functions.md#peaks) [`stackdipole`](Basic_Syntax/Functions.md#stackdipole) [`stackfield`](Basic_Syntax/Functions.md#stackfield) [`stackpurcell`](Basic_Syntax/Functions.md#stackpurcell) [`stackrt`](Basic_Syntax/Functions.md#stackrt) [`topoparamstogradient`](Basic_Syntax/Functions.md#topoparamstogradient) [`topoparamstoindex`](Basic_Syntax/Functions.md#topoparamstoindex) [`topoparamstominfeaturegradient`](Basic_Syntax/Functions.md#topoparamstominfeaturegradient) [`topoparamstominfeaturesizeindicator`](Basic_Syntax/Functions.md#topoparamstominfeaturesizeindicator)

</div>

### [Basic Maths](Basic_Syntax/Basic_maths.md)

Elementary functions including trigonometric, logarithmic, exponential and power functions, and basic mathematical operations such as calculating absolute value, getting real part or imaginary part.

<div class="cmd-index" data-cmd-index>

[`abs`](Basic_Syntax/Basic_maths.md#abs) [`acos`](Basic_Syntax/Basic_maths.md#acos) [`acosd`](Basic_Syntax/Basic_maths.md#acosd) [`all`](Basic_Syntax/Basic_maths.md#all) [`angle`](Basic_Syntax/Basic_maths.md#angle) [`any`](Basic_Syntax/Basic_maths.md#any) [`asin`](Basic_Syntax/Basic_maths.md#asin) [`asind`](Basic_Syntax/Basic_maths.md#asind) [`atan`](Basic_Syntax/Basic_maths.md#atan) [`atan2`](Basic_Syntax/Basic_maths.md#atan2) [`atan2d`](Basic_Syntax/Basic_maths.md#atan2d) [`atand`](Basic_Syntax/Basic_maths.md#atand) [`cart2cyl`](Basic_Syntax/Basic_maths.md#cart2cyl) [`cart2sph`](Basic_Syntax/Basic_maths.md#cart2sph) [`ceil`](Basic_Syntax/Basic_maths.md#ceil) [`compan`](Basic_Syntax/Basic_maths.md#compan) [`complement`](Basic_Syntax/Basic_maths.md#complement) [`conj`](Basic_Syntax/Basic_maths.md#conj) [`cos`](Basic_Syntax/Basic_maths.md#cos) [`cosd`](Basic_Syntax/Basic_maths.md#cosd) [`cross`](Basic_Syntax/Basic_maths.md#cross) [`cumprod`](Basic_Syntax/Basic_maths.md#cumprod) [`cumsum`](Basic_Syntax/Basic_maths.md#cumsum) [`cyl2sph`](Basic_Syntax/Basic_maths.md#cyl2sph) [`dot`](Basic_Syntax/Basic_maths.md#dot) [`exp`](Basic_Syntax/Basic_maths.md#exp) [`eye`](Basic_Syntax/Basic_maths.md#eye) [`findpeaks`](Basic_Syntax/Basic_maths.md#findpeaks) [`fix`](Basic_Syntax/Basic_maths.md#fix) [`flip`](Basic_Syntax/Basic_maths.md#flip) [`floor`](Basic_Syntax/Basic_maths.md#floor) [`frexp`](Basic_Syntax/Basic_maths.md#frexp) [`imag`](Basic_Syntax/Basic_maths.md#imag) [`indexbyxy`](Basic_Syntax/Basic_maths.md#indexbyxy) [`inf`](Basic_Syntax/Basic_maths.md#inf) [`int`](Basic_Syntax/Basic_maths.md#int) [`intersection`](Basic_Syntax/Basic_maths.md#intersection) [`iscolumn`](Basic_Syntax/Basic_maths.md#iscolumn) [`isrow`](Basic_Syntax/Basic_maths.md#isrow) [`ldexp`](Basic_Syntax/Basic_maths.md#ldexp) [`length`](Basic_Syntax/Basic_maths.md#length) [`linspace`](Basic_Syntax/Basic_maths.md#linspace) [`log`](Basic_Syntax/Basic_maths.md#log) [`log10`](Basic_Syntax/Basic_maths.md#log10) [`logspace`](Basic_Syntax/Basic_maths.md#logspace) [`max`](Basic_Syntax/Basic_maths.md#max) [`maxi`](Basic_Syntax/Basic_maths.md#maxi) [`meshgrid`](Basic_Syntax/Basic_maths.md#meshgrid) [`min`](Basic_Syntax/Basic_maths.md#min) [`mini`](Basic_Syntax/Basic_maths.md#mini) [`mod`](Basic_Syntax/Basic_maths.md#mod) [`nan`](Basic_Syntax/Basic_maths.md#nan) [`ndgrid`](Basic_Syntax/Basic_maths.md#ndgrid) [`ones`](Basic_Syntax/Basic_maths.md#ones) [`pow`](Basic_Syntax/Basic_maths.md#pow) [`prod`](Basic_Syntax/Basic_maths.md#prod) [`rand`](Basic_Syntax/Basic_maths.md#rand) [`real`](Basic_Syntax/Basic_maths.md#real) [`rem`](Basic_Syntax/Basic_maths.md#rem) [`reshape`](Basic_Syntax/Basic_maths.md#reshape) [`rot90`](Basic_Syntax/Basic_maths.md#rot90) [`round`](Basic_Syntax/Basic_maths.md#round) [`sign`](Basic_Syntax/Basic_maths.md#sign) [`sin`](Basic_Syntax/Basic_maths.md#sin) [`sind`](Basic_Syntax/Basic_maths.md#sind) [`size`](Basic_Syntax/Basic_maths.md#size) [`sizeof`](Basic_Syntax/Basic_maths.md#sizeof) [`sort`](Basic_Syntax/Basic_maths.md#sort) [`sort2`](Basic_Syntax/Basic_maths.md#sort2) [`sph2cart`](Basic_Syntax/Basic_maths.md#sph2cart) [`sqrt`](Basic_Syntax/Basic_maths.md#sqrt) [`squeeze`](Basic_Syntax/Basic_maths.md#squeeze) [`srand`](Basic_Syntax/Basic_maths.md#srand) [`sum`](Basic_Syntax/Basic_maths.md#sum) [`tan`](Basic_Syntax/Basic_maths.md#tan) [`tand`](Basic_Syntax/Basic_maths.md#tand) [`union`](Basic_Syntax/Basic_maths.md#union) [`zeros`](Basic_Syntax/Basic_maths.md#zeros)

</div>

### [Advanced Maths](Basic_Syntax/Advanced_math.md)

Functions used for advanced calculations such as differential and integral calculation, Fourier analysis, and interpolation.

<div class="cmd-index" data-cmd-index>

[`czt`](Basic_Syntax/Advanced_math.md#czt) [`czt1d`](Basic_Syntax/Advanced_math.md#czt1d) [`dft`](Basic_Syntax/Advanced_math.md#dft) [`diff`](Basic_Syntax/Advanced_math.md#diff) [`fft`](Basic_Syntax/Advanced_math.md#fft) [`fft2`](Basic_Syntax/Advanced_math.md#fft2) [`fftshift`](Basic_Syntax/Advanced_math.md#fftshift) [`fftw`](Basic_Syntax/Advanced_math.md#fftw) [`filter`](Basic_Syntax/Advanced_math.md#filter) [`ifft`](Basic_Syntax/Advanced_math.md#ifft) [`ifft2`](Basic_Syntax/Advanced_math.md#ifft2) [`integrate`](Basic_Syntax/Advanced_math.md#integrate) [`interp`](Basic_Syntax/Advanced_math.md#interp) [`pchip`](Basic_Syntax/Advanced_math.md#pchip)

</div>

### [Matrix Calculations](Basic_Syntax/Matrix_functions.md)

Functions for basic matrix operations and solving matrix equations.

<div class="cmd-index" data-cmd-index>

[`backsub`](Basic_Syntax/Matrix_functions.md#backsub) [`balance`](Basic_Syntax/Matrix_functions.md#balance) [`chol`](Basic_Syntax/Matrix_functions.md#chol) [`det`](Basic_Syntax/Matrix_functions.md#det) [`diag`](Basic_Syntax/Matrix_functions.md#diag) [`eig`](Basic_Syntax/Matrix_functions.md#eig) [`factor`](Basic_Syntax/Matrix_functions.md#factor) [`full`](Basic_Syntax/Matrix_functions.md#full) [`hess`](Basic_Syntax/Matrix_functions.md#hess) [`inv`](Basic_Syntax/Matrix_functions.md#inv) [`lu`](Basic_Syntax/Matrix_functions.md#lu) [`lyap`](Basic_Syntax/Matrix_functions.md#lyap) [`mnorm`](Basic_Syntax/Matrix_functions.md#mnorm) [`norm`](Basic_Syntax/Matrix_functions.md#norm) [`ode`](Basic_Syntax/Matrix_functions.md#ode) [`permute`](Basic_Syntax/Matrix_functions.md#permute) [`pinv`](Basic_Syntax/Matrix_functions.md#pinv) [`poly`](Basic_Syntax/Matrix_functions.md#poly) [`qr`](Basic_Syntax/Matrix_functions.md#qr) [`rank`](Basic_Syntax/Matrix_functions.md#rank) [`rcond`](Basic_Syntax/Matrix_functions.md#rcond) [`schur`](Basic_Syntax/Matrix_functions.md#schur) [`solve`](Basic_Syntax/Matrix_functions.md#solve) [`sparse`](Basic_Syntax/Matrix_functions.md#sparse) [`spconvert`](Basic_Syntax/Matrix_functions.md#spconvert) [`svd`](Basic_Syntax/Matrix_functions.md#svd) [`sylv`](Basic_Syntax/Matrix_functions.md#sylv) [`symm`](Basic_Syntax/Matrix_functions.md#symm) [`trace`](Basic_Syntax/Matrix_functions.md#trace) [`tril`](Basic_Syntax/Matrix_functions.md#tril) [`triu`](Basic_Syntax/Matrix_functions.md#triu) [`vpnorm`](Basic_Syntax/Matrix_functions.md#vpnorm)

</div>

## [Getting Data](data_getting.md)

Functions for querying object properties and result data, checking whether desired data exists, and getting results from sources, monitors, or analysis groups.

<div class="cmd-index" data-cmd-index>

[`get`](data_getting.md#get) [`getattribute`](data_getting.md#getattribute) [`getcommands`](data_getting.md#getcommands) [`getdata`](data_getting.md#getdata) [`getdataset`](data_getting.md#getdataset) [`getdipolepower`](data_getting.md#getdipolepower) [`getelectric`](data_getting.md#getelectric) [`getemeanalysis`](data_getting.md#getemeanalysis) [`getemesweep`](data_getting.md#getemesweep) [`getmagnetic`](data_getting.md#getmagnetic) [`getnamed`](data_getting.md#getnamed) [`getnumber`](data_getting.md#getnumber) [`getparameter`](data_getting.md#getparameter) [`getparentdata`](data_getting.md#getparentdata) [`getports`](data_getting.md#getports) [`getprogrampath`](data_getting.md#getprogrampath) [`getrawdata`](data_getting.md#getrawdata) [`getresult`](data_getting.md#getresult) [`getresultdata`](data_getting.md#getresultdata) [`getsolverdata`](data_getting.md#getsolverdata) [`getsourceintensity`](data_getting.md#getsourceintensity) [`getsourcelist`](data_getting.md#getsourcelist) [`getsourcenorm`](data_getting.md#getsourcenorm) [`getsourcepower`](data_getting.md#getsourcepower) [`getsweepoptdata`](data_getting.md#getsweepoptdata) [`getunits`](data_getting.md#getunits) [`getworkpath`](data_getting.md#getworkpath) [`havedata`](data_getting.md#havedata) [`havesweepoptdata`](data_getting.md#havesweepoptdata) [`ishomogeneity`](data_getting.md#ishomogeneity) [`selectparent`](data_getting.md#selectparent) [`setemeanalysis`](data_getting.md#setemeanalysis)

</div>

## [Object Properties List](object-properties-list.md)

The properties that `get` returns and `set` accepts for every object type and every INTERCONNECT element, including the variants that depend on the solver dimension and on element options.

<div class="cmd-index" data-cmd-index>

[`Structures`](object-properties-list.md#structures) [`Groups`](object-properties-list.md#groups) [`Solvers and mesh`](object-properties-list.md#solvers-and-mesh) [`Sources`](object-properties-list.md#sources) [`Ports`](object-properties-list.md#ports) [`Monitors`](object-properties-list.md#monitors) [`Doping objects`](object-properties-list.md#doping-objects) [`Interconnect elements`](object-properties-list.md#interconnect-elements)

</div>

## [Setting Objects](object_setting.md)

Functions used to add, set, and operate objects, as well as add and set materials.

<div class="cmd-index" data-cmd-index>

[`add2dpolygon`](object_setting.md#add2dpolygon) [`add2drect`](object_setting.md#add2drect) [`addanalysisgroup`](object_setting.md#addanalysisgroup) [`addarcwaveguide`](object_setting.md#addarcwaveguide) [`addassemblygroup`](object_setting.md#addassemblygroup) [`addcircle`](object_setting.md#addcircle) [`addcirclering`](object_setting.md#addcirclering) [`addcone`](object_setting.md#addcone) [`adddipole`](object_setting.md#adddipole) [`addelement`](object_setting.md#addelement) [`addellipse`](object_setting.md#addellipse) [`addellipsering`](object_setting.md#addellipsering) [`addemeindex`](object_setting.md#addemeindex) [`addemeport`](object_setting.md#addemeport) [`addemeprofile`](object_setting.md#addemeprofile) [`addequation`](object_setting.md#addequation) [`addfieldmonitor`](object_setting.md#addfieldmonitor) [`addgaussiansource`](object_setting.md#addgaussiansource) [`addgroup`](object_setting.md#addgroup) [`addimportgeneration`](object_setting.md#addimportgeneration) [`addimportnk`](object_setting.md#addimportnk) [`addimportsource`](object_setting.md#addimportsource) [`addindexmonitor`](object_setting.md#addindexmonitor) [`addlineartaper`](object_setting.md#addlineartaper) [`addlinearwaveguide`](object_setting.md#addlinearwaveguide) [`addmaterial`](object_setting.md#addmaterial) [`addmodeport`](object_setting.md#addmodeport) [`addmodesource`](object_setting.md#addmodesource) [`addmonitor2dataset`](object_setting.md#addmonitor2dataset) [`addobject`](object_setting.md#addobject) [`addparametervariable`](object_setting.md#addparametervariable) [`addphotoniccrystal`](object_setting.md#addphotoniccrystal) [`addplanarsolid`](object_setting.md#addplanarsolid) [`addplane`](object_setting.md#addplane) [`addpoly`](object_setting.md#addpoly) [`addportgroup`](object_setting.md#addportgroup) [`addpowermonitor`](object_setting.md#addpowermonitor) [`addpyramid`](object_setting.md#addpyramid) [`addrect`](object_setting.md#addrect) [`addresultvariable`](object_setting.md#addresultvariable) [`addsector`](object_setting.md#addsector) [`addsetupvariable`](object_setting.md#addsetupvariable) [`addsidewallarc`](object_setting.md#addsidewallarc) [`addsidewallbezier`](object_setting.md#addsidewallbezier) [`addsidewalllinear`](object_setting.md#addsidewalllinear) [`addsphere`](object_setting.md#addsphere) [`addstructuregroup`](object_setting.md#addstructuregroup) [`addsweep`](object_setting.md#addsweep) [`addsweepparameter`](object_setting.md#addsweepparameter) [`addsweepresult`](object_setting.md#addsweepresult) [`addtfsf`](object_setting.md#addtfsf) [`addtimemonitor`](object_setting.md#addtimemonitor) [`addtogroup`](object_setting.md#addtogroup) [`addtriangle`](object_setting.md#addtriangle) [`addvertex`](object_setting.md#addvertex) [`autoarrange`](object_setting.md#autoarrange) [`connect`](object_setting.md#connect) [`copy`](object_setting.md#copy) [`createcompound`](object_setting.md#createcompound) [`deletesweep`](object_setting.md#deletesweep) [`delvertex`](object_setting.md#delvertex) [`disable`](object_setting.md#disable) [`disconnect`](object_setting.md#disconnect) [`enable`](object_setting.md#enable) [`flipelement`](object_setting.md#flipelement) [`getmaterial`](object_setting.md#getmaterial) [`getmaterialmodel`](object_setting.md#getmaterialmodel) [`getsweep`](object_setting.md#getsweep) [`importnk`](object_setting.md#importnk) [`importnk2`](object_setting.md#importnk2) [`insertsweep`](object_setting.md#insertsweep) [`loadfullportmodes`](object_setting.md#loadfullportmodes) [`pin`](object_setting.md#pin) [`removeallportmodes`](object_setting.md#removeallportmodes) [`removefromgroup`](object_setting.md#removefromgroup) [`removesweepparameter`](object_setting.md#removesweepparameter) [`removesweepresult`](object_setting.md#removesweepresult) [`rotateelement`](object_setting.md#rotateelement) [`select`](object_setting.md#select) [`selectall`](object_setting.md#selectall) [`selectpartial`](object_setting.md#selectpartial) [`set`](object_setting.md#set) [`setexpression`](object_setting.md#setexpression) [`setmaterial`](object_setting.md#setmaterial) [`setnamed`](object_setting.md#setnamed) [`setposition`](object_setting.md#setposition) [`setsourcesignal`](object_setting.md#setsourcesignal) [`setsweep`](object_setting.md#setsweep) [`shiftselect`](object_setting.md#shiftselect) [`shiftselectpartial`](object_setting.md#shiftselectpartial) [`switchtobackview`](object_setting.md#switchtobackview) [`switchtobottomview`](object_setting.md#switchtobottomview) [`switchtofrontview`](object_setting.md#switchtofrontview) [`switchtoleftview`](object_setting.md#switchtoleftview) [`switchtorightview`](object_setting.md#switchtorightview) [`switchtotopview`](object_setting.md#switchtotopview) [`switchtoXYview`](object_setting.md#switchtoxyview) [`switchtoZXview`](object_setting.md#switchtozxview) [`switchtoZYview`](object_setting.md#switchtozyview) [`unpin`](object_setting.md#unpin) [`unselectall`](object_setting.md#unselectall) [`updateindexmonitor`](object_setting.md#updateindexmonitor)

</div>

## [Simulation](simulation.md)

Functions mainly used to set simulation parameters and control the running of a project.

<div class="cmd-index" data-cmd-index>

[`addeme`](simulation.md#addeme) [`addfdcharge`](simulation.md#addfdcharge) [`addfde`](simulation.md#addfde) [`addfdfd`](simulation.md#addfdfd) [`addfdtd`](simulation.md#addfdtd) [`addjob`](simulation.md#addjob) [`addmesh`](simulation.md#addmesh) [`addrcwa`](simulation.md#addrcwa) [`clearjobs`](simulation.md#clearjobs) [`emepropagate`](simulation.md#emepropagate) [`emesweep`](simulation.md#emesweep) [`getresourceinfo`](simulation.md#getresourceinfo) [`listjobs`](simulation.md#listjobs) [`run`](simulation.md#run) [`runanalysis`](simulation.md#runanalysis) [`runjobs`](simulation.md#runjobs) [`runsetup`](simulation.md#runsetup) [`runsweep`](simulation.md#runsweep) [`solvemode`](simulation.md#solvemode) [`switchtodesign`](simulation.md#switchtodesign) [`switchtorun`](simulation.md#switchtorun)

</div>

## [Data Visualization](visualizing_data.md)

Script commands including different plot functions and graphics formatting commands.

<div class="cmd-index" data-cmd-index>

[`add2visualizer`](visualizing_data.md#add2visualizer) [`close`](visualizing_data.md#close) [`closeall`](visualizing_data.md#closeall) [`figure`](visualizing_data.md#figure) [`holdoff`](visualizing_data.md#holdoff) [`holdon`](visualizing_data.md#holdon) [`image`](visualizing_data.md#image) [`legend`](visualizing_data.md#legend) [`mesh`](visualizing_data.md#mesh) [`plot`](visualizing_data.md#plot) [`plotyy`](visualizing_data.md#plotyy) [`polar`](visualizing_data.md#polar) [`rlim`](visualizing_data.md#rlim) [`smithchart`](visualizing_data.md#smithchart) [`subplot`](visualizing_data.md#subplot) [`surf`](visualizing_data.md#surf) [`surfsph`](visualizing_data.md#surfsph) [`thetalim`](visualizing_data.md#thetalim) [`title`](visualizing_data.md#title) [`vectorplot`](visualizing_data.md#vectorplot) [`visualize`](visualizing_data.md#visualize) [`xlabel`](visualizing_data.md#xlabel) [`xlim`](visualizing_data.md#xlim) [`y2lim`](visualizing_data.md#y2lim) [`ylabel`](visualizing_data.md#ylabel) [`ylabel2`](visualizing_data.md#ylabel2) [`ylim`](visualizing_data.md#ylim) [`zlabel`](visualizing_data.md#zlabel)

</div>

## [Miscellaneous](miscellaneous.md)

Various operations in the workspace: in the script workspace, users can perform basic operations such as printing and drawing on existing variables through the GUI.

<div class="cmd-index" data-cmd-index>

[`print`](miscellaneous.md#print)

</div>
