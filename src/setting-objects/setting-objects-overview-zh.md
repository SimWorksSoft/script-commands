---
title: 对象设置
description: 介绍添加和设置结构、光源、监视器、组、材料与变量等对象的函数。
keywords: Set object,Add object,Manipulate structures,Select plane sources,Add index monitors,Add analysis groups,Set material,Add rectangle,Add mode port
businessId: Script-Commands_setting-objects
language: zh-CN
sort:
published: true
date: 2024-03-04T07:18:09.531Z
tags: objectsetting
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# 对象设置

**This section introduces the functions that can be used to add and manipulate objects such as structures, sources, monitors, groups, materials, and variables.**

## Structure

- [`addpoly`](addpoly-zh.md)
- [`addrect`](addrect-zh.md)
- [`addtriangle`](addtriangle-zh.md)
- [`addellipse`](addellipse-zh.md)
- [`addcircle`](addcircle-zh.md)
- [`addsector`](addsector-zh.md)
- [`addcirclering`](addcirclering-zh.md)
- [`addellipsering`](addellipsering-zh.md)
- [`addsphere`](addsphere-zh.md)
- [`addpyramid`](addpyramid-zh.md)
- [`addcone`](addcone-zh.md)
- [`addlinearwaveguide`](addlinearwaveguide-zh.md)
- [`addarcwaveguide`](addarcwaveguide-zh.md)
- [`addlineartaper`](addlineartaper-zh.md)
- [`addsidewalllinear`](addsidewalllinear-zh.md)
- [`addsidewallarc`](addsidewallarc-zh.md)
- [`addsidewallbezier`](addsidewallbezier-zh.md)
- [`addequation`](addequation-zh.md)
- [`add2drect`](add2drect-zh.md)
- [`addvertex`](addvertex-zh.md)
- [`delvertex`](delvertex-zh.md)
- [`add2dpolygon`](add2dpolygon-zh.md)
- [`addphotoniccrystal`](addphotoniccrystal-zh.md)
- [`addplanarsolid`](addplanarsolid-zh.md)

### (n,k) Material Import

- [`addimportnk`](addimportnk-zh.md)
- [`importnk`](importnk-zh.md)
- [`importnk2`](importnk2-zh.md)

## Group

- [`addgroup`](addgroup-zh.md)
- [`addstructuregroup`](addstructuregroup-zh.md)
- [`addassemblygroup`](addassemblygroup-zh.md)
- [`addanalysisgroup`](addanalysisgroup-zh.md)
- [`addtogroup`](addtogroup-zh.md)
- [`removefromgroup`](removefromgroup-zh.md)
- [`addsetupvariable`](addsetupvariable-zh.md)
- [`addparametervariable`](addparametervariable-zh.md)
- [`addresultvariable`](addresultvariable-zh.md)
- [`addobject`](addobject-zh.md)

## Element

- [`addelement`](addelement-zh.md)
- [`setposition`](setposition-zh.md)
- [`flipelement`](flipelement-zh.md)
- [`rotateelement`](rotateelement-zh.md)
- [`connect`](connect-zh.md)
- [`disconnect`](disconnect-zh.md)
- [`createcompound`](createcompound-zh.md)
- [`autoarrange`](autoarrange-zh.md)
- [`setexpression`](setexpression-zh.md)
- [`addport (Interconnect)`](addport-interconnect-zh.md)

## Source

- [`adddipole`](adddipole-zh.md)
- [`addplane`](addplane-zh.md)
- [`addtfsf`](addtfsf-zh.md)
- [`addmodesource`](addmodesource-zh.md)
- [`addgaussiansource`](addgaussiansource-zh.md)
- [`addportgroup`](addportgroup-zh.md)
- [`addport (FDTD)`](addport-fdtd-zh.md)
- [`addmodeport`](addmodeport-zh.md)
- [`addemeport`](addemeport-zh.md)
- [`addimportsource`](addimportsource-zh.md)
- [`setsourcesignal`](setsourcesignal-zh.md)
- [`addimportgeneration`](addimportgeneration-zh.md)

## Monitor

- [`addpowermonitor`](addpowermonitor-zh.md)
- [`addfieldmonitor`](addfieldmonitor-zh.md)
- [`addemeprofile`](addemeprofile-zh.md)
- [`addtimemonitor`](addtimemonitor-zh.md)
- [`addindexmonitor`](addindexmonitor-zh.md)
- [`addemeindex`](addemeindex-zh.md)
- [`updateindexmonitor`](updateindexmonitor-zh.md)
- [`addmonitor2dataset`](addmonitor2dataset-zh.md)

## Material

- [`addmaterial`](addmaterial-zh.md)
- [`setmaterial`](setmaterial-zh.md)
- [`getmaterial`](getmaterial-zh.md)
- [`getmaterialmodel`](getmaterialmodel-zh.md)

## Optimizations and Sweeps

- [`addsweep`](addsweep-zh.md)
- [`insertsweep`](insertsweep-zh.md)
- [`deletesweep`](deletesweep-zh.md)
- [`setsweep`](setsweep-zh.md)
- [`getsweep`](getsweep-zh.md)
- [`addsweepparameter`](addsweepparameter-zh.md)
- [`removesweepparameter`](removesweepparameter-zh.md)
- [`addsweepresult`](addsweepresult-zh.md)
- [`removesweepresult`](removesweepresult-zh.md)
- [`loadfullportmodes`](loadfullportmodes-zh.md)
- [`removeallportmodes`](removeallportmodes-zh.md)

## Common Manipulation

- [`set`](set-zh.md)
- [`setnamed`](setnamed-zh.md)
- [`select`](select-zh.md)
- [`selectpartial`](selectpartial-zh.md)
- [`selectall`](selectall-zh.md)
- [`shiftselect`](shiftselect-zh.md)
- [`shiftselectpartial`](shiftselectpartial-zh.md)
- [`unselectall`](unselectall-zh.md)
- [`pin`](pin-zh.md)
- [`unpin`](unpin-zh.md)
- [`disable`](disable-zh.md)
- [`enable`](enable-zh.md)
- [`copy`](copy-zh.md)

## View 

- [`switchtotopview`](switchtotopview-zh.md)
- [`switchtobottomview`](switchtobottomview-zh.md)
- [`switchtofrontview`](switchtofrontview-zh.md)
- [`switchtobackview`](switchtobackview-zh.md)
- [`switchtoleftview`](switchtoleftview-zh.md)
- [`switchtorightview`](switchtorightview-zh.md)
- [`switchtoZXview`](switchtozxview-zh.md)
- [`switchtoZYview`](switchtozyview-zh.md)
- [`switchtoXYview`](switchtoxyview-zh.md)
- [`setemeanalysis`](setemeanalysis-zh.md)