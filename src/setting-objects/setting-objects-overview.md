---
title: Setting Objects
description: This section introduces the functions that can be used to add and manipulate objects such as structures, sources, monitors, groups, material, and variables.
keywords: Set object,Add object,Manipulate structures,Select plane sources,Add index monitors,Add analysis groups,Set material,Add rectangle,Add mode port
businessId: Script-Commands_setting-objects
language: en-US
sort:
published: true
date: 2024-03-04T07:18:09.531Z
tags: objectsetting
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# Setting Objects

**This section introduces the functions that can be used to add and manipulate objects such as structures, sources, monitors, groups, materials, and variables.**

## Structure

- [`addpoly`](addpoly.md)
- [`addrect`](addrect.md)
- [`addtriangle`](addtriangle.md)
- [`addellipse`](addellipse.md)
- [`addcircle`](addcircle.md)
- [`addsector`](addsector.md)
- [`addcirclering`](addcirclering.md)
- [`addellipsering`](addellipsering.md)
- [`addsphere`](addsphere.md)
- [`addpyramid`](addpyramid.md)
- [`addcone`](addcone.md)
- [`addlinearwaveguide`](addlinearwaveguide.md)
- [`addarcwaveguide`](addarcwaveguide.md)
- [`addlineartaper`](addlineartaper.md)
- [`addsidewalllinear`](addsidewalllinear.md)
- [`addsidewallarc`](addsidewallarc.md)
- [`addsidewallbezier`](addsidewallbezier.md)
- [`addequation`](addequation.md)
- [`add2drect`](add2drect.md)
- [`addvertex`](addvertex.md)
- [`delvertex`](delvertex.md)
- [`add2dpolygon`](add2dpolygon.md)
- [`addphotoniccrystal`](addphotoniccrystal.md)
- [`addplanarsolid`](addplanarsolid.md)

### (n,k) Material Import

- [`addimportnk`](addimportnk.md)
- [`importnk`](importnk.md)
- [`importnk2`](importnk2.md)

## Group

- [`addgroup`](addgroup.md)
- [`addstructuregroup`](addstructuregroup.md)
- [`addassemblygroup`](addassemblygroup.md)
- [`addanalysisgroup`](addanalysisgroup.md)
- [`addtogroup`](addtogroup.md)
- [`removefromgroup`](removefromgroup.md)
- [`addsetupvariable`](addsetupvariable.md)
- [`addparametervariable`](addparametervariable.md)
- [`addresultvariable`](addresultvariable.md)
- [`addobject`](addobject.md)

## Element

- [`addelement`](addelement.md)
- [`setposition`](setposition.md)
- [`setrectangle`](setrectangle.md)
- [`flipelement`](flipelement.md)
- [`rotateelement`](rotateelement.md)
- [`connect`](connect.md)
- [`disconnect`](disconnect.md)
- [`createcompound`](createcompound.md)
- [`autoarrange`](autoarrange.md)
- [`setexpression`](setexpression.md)
- [`addport (Interconnect)`](addport-interconnect.md)

## Source

- [`adddipole`](adddipole.md)
- [`addplane`](addplane.md)
- [`addtfsf`](addtfsf.md)
- [`addmodesource`](addmodesource.md)
- [`addgaussiansource`](addgaussiansource.md)
- [`addportgroup`](addportgroup.md)
- [`addport (FDTD)`](addport-fdtd.md)
- [`addmodeport`](addmodeport.md)
- [`addemeport`](addemeport.md)
- [`addimportsource`](addimportsource.md)
- [`setsourcesignal`](setsourcesignal.md)
- [`addimportgeneration`](addimportgeneration.md)

## Monitor

- [`addpowermonitor`](addpowermonitor.md)
- [`addfieldmonitor`](addfieldmonitor.md)
- [`addemeprofile`](addemeprofile.md)
- [`addtimemonitor`](addtimemonitor.md)
- [`addindexmonitor`](addindexmonitor.md)
- [`addemeindex`](addemeindex.md)
- [`updateindexmonitor`](updateindexmonitor.md)
- [`addmonitor2dataset`](addmonitor2dataset.md)

## Material

- [`addmaterial`](addmaterial.md)
- [`setmaterial`](setmaterial.md)
- [`getmaterial`](getmaterial.md)
- [`getmaterialmodel`](getmaterialmodel.md)

## Optimizations and Sweeps

- [`addsweep`](addsweep.md)
- [`insertsweep`](insertsweep.md)
- [`deletesweep`](deletesweep.md)
- [`setsweep`](setsweep.md)
- [`getsweep`](getsweep.md)
- [`addsweepparameter`](addsweepparameter.md)
- [`removesweepparameter`](removesweepparameter.md)
- [`addsweepresult`](addsweepresult.md)
- [`removesweepresult`](removesweepresult.md)
- [`loadfullportmodes`](loadfullportmodes.md)
- [`removeallportmodes`](removeallportmodes.md)

## Common Manipulation

- [`set`](set.md)
- [`setnamed`](setnamed.md)
- [`select`](select.md)
- [`selectpartial`](selectpartial.md)
- [`selectall`](selectall.md)
- [`shiftselect`](shiftselect.md)
- [`shiftselectpartial`](shiftselectpartial.md)
- [`unselectall`](unselectall.md)
- [`pin`](pin.md)
- [`unpin`](unpin.md)
- [`disable`](disable.md)
- [`enable`](enable.md)
- [`copy`](copy.md)

## View 

- [`switchtotopview`](switchtotopview.md)
- [`switchtobottomview`](switchtobottomview.md)
- [`switchtofrontview`](switchtofrontview.md)
- [`switchtobackview`](switchtobackview.md)
- [`switchtoleftview`](switchtoleftview.md)
- [`switchtorightview`](switchtorightview.md)
- [`switchtoZXview`](switchtozxview.md)
- [`switchtoZYview`](switchtozyview.md)
- [`switchtoXYview`](switchtoxyview.md)
- [`setemeanalysis`](setemeanalysis.md)