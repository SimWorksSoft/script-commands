---
title: 对象属性字母表
description: 按参数 Key（Parameter）字母顺序索引所有脚本 set/get 属性，列出每个 Key 适用的对象及设置前需先设置的前置 Key。
keywords: 对象属性,Key,Parameter,前置条件,get,set,FDTD,FDFD,FDE,EME,RCWA,FDCharge
businessId: Script-Commands_object-properties-alphabetical
language: zh-CN
sort:
published: true
date: 2026-12-17T01:50:00.000Z
tags: 脚本
editor: markdown
dateCreated: 2026-12-17T01:50:00.000Z
---

# 对象属性字母表

**以属性名（Key / Parameter）为主索引，汇总所有对象支持 `get` / `set` 的参数、适用对象（结构）以及调用 `set` 前需满足的前置 Key 条件。**

- 所有 Key 按不区分大小写的字母顺序排列；括号内列出脚本同样接受的别名。
- 若某 Key 标记为“只读”，表示仅可 `get` 不可 `set`。
- 若需按对象反查完整属性表，请参阅 [对象属性列表按对象分类](object-properties-list-zh.md)。

|Parameter (Key)|支持的参数类型 (Value Type)|可选值 (Options)|适用对象（结构）|前置设置（需先设置的 Key）|
|:---|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|-|
|`2d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|-|
|`3d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|-|
|`a`|number|-|Photonic Crystal|-|
|`accuracy level`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|FDE, EME|需先设置 `correct backward propagating modes` = `1`|
|`advanced pml settings`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`allow custom fde settings`|number (0/1) or string|-|EME|-|
|`alpha`|number|-|Photonic Crystal|需先设置 `lattice type` = `"Custom Lattice"`|
|`amplitude`|number|-|全部 Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver|-|
|`analysis script`|string|-|Analysis Group|-|
|`analysis type`|choice|`"model analysis" (1), "frequency sweep analysis" (2)`|FDE|FDE 求解器仅在运行/分析态（Run Layout）可见并可设|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|全部 Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`angle phi`|number|-|RCWA|-|
|`angle theta`|number|-|RCWA|-|
|`apodization center`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|需先设置 `apodization type` != `"none"`|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|-|
|`apodization time width`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|需先设置 `apodization type` != `"none"`|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|-|
|`as source port`|string|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|-|
|`as source port id`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|-|
|`auto scale pml parameters`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`auto shutoff maximum threshold`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `numerical divergence` = `1`|
|`auto shutoff ratio`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `early shutoff` = `1`|
|`automatically remove pml modes`|number (0/1) or string|-|FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`b`|number|-|Photonic Crystal|需先设置 `lattice type` = `"Custom Lattice"`|
|`background index`|number|-|全部 Solvers|需先设置 `background material` = `"<custom defined dielectric>"`（自定义电介质）|
|`background material`|string|-|全部 Solvers|-|
|`bandwidth`|number|-|全部 Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|光源：需先设置 `frequency/time domain` = `"time"`、`modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`|
|`base on source setting`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`beta`|number|-|Photonic Crystal|需先设置 `lattice type` = `"Custom Lattice"`|
|`bloch kx`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|需先将边界条件设为 `"Bloch"` 且 `using source angle` = `0`（2D 下需 X 轴有效）|
|`bloch ky`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|需先将边界条件设为 `"Bloch"` 且 `using source angle` = `0`（且 `dimension` = `"3d"` / Y 轴有效）|
|`bloch kz`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|需先将边界条件设为 `"Bloch"` 且 `using source angle` = `0`（2D 下需 Z 轴有效）|
|`bottom make ellipse`|number (0/1) or string|-|Cone|-|
|`bottom radius`|number|-|Cone|-|
|`bottom radius 2`|number|-|Cone|需先设置 `bottom make ellipse` = `1`|
|`bottom width` (`base width`)|number|-|Sidewall Linear, Sidewall Arc, Sidewall Bezier|-|
|`bottom x span`|number|-|Pyramid|仅在 `scene view type` 为 XY 或 ZX 视图时可用|
|`bottom y span`|number|-|Pyramid|仅在 `scene view type` 为 XY 或 ZY 视图时可用|
|`bottom z span`|number|-|Pyramid|仅在 `scene view type` 为 ZY 或 ZX 视图时可用|
|`boundary conditions x max` (`bct x max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|-|
|`boundary conditions x min` (`bct x min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|-|
|`boundary conditions y max` (`bct y max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|-|
|`boundary conditions y min` (`bct y min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|-|
|`boundary conditions z max` (`bct z max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`boundary conditions z min` (`bct z min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`broad bandwidth`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`buffer`|number|-|Mesh|需先设置 `geometry type` = `"base on a structure"`|
|`c`|number|-|Photonic Crystal, 2D Rectangle|-|
|`calculate characteristic impedance`|number (0/1) or string|-|FDE|-|
|`calculate group index`|number (0/1) or string|-|FDE, EME|-|
|`cells`|array|-|EME|-|
|`cells x`|number|-|全部 Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|-|
|`cells y`|number|-|全部 Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|-|
|`cells z`|number|-|全部 Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|-|
|`center end x`|number|-|Sidewall Linear|仅在 `scene view type` 为 XY 视图时可用|
|`center end y`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZY 视图时可用|
|`center end z`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZX 视图时可用|
|`center start x`|number|-|Sidewall Linear|仅在 `scene view type` 为 XY 视图时可用|
|`center start y`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZY 视图时可用|
|`center start z`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZX 视图时可用|
|`center x`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`|
|`center x pos`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZX 视图时可用|
|`center y`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`|
|`center y pos`|number|-|Sidewall Linear|仅在 `scene view type` 为 XY 视图时可用|
|`center z pos`|number|-|Sidewall Linear|仅在 `scene view type` 为 ZY 视图时可用|
|`central frequency`|number|-|全部 Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|光源：需先设置 `frequency/time domain` = `"time"`（时域）；监视器：需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|全部 Sources, EME, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|光源：需先设置 `frequency/time domain` = `"frequency"`（频域）；监视器：需先设置 `base on source setting` = `0`|
|`coefficients`|matrix|-|Surface|需先设置 `polynomial` = `1`|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|-|
|`concentration`|number|-|Constant Doping, Diffusion Doping|-|
|`conic`|number|-|Surface|-|
|`conic constant`|number|-|Surface|需先设置 `conic` = `1`|
|`continuous wave`|number (0/1) or string|-|全部 Sources|-|
|`correct backward propagating modes`|number (0/1) or string|-|FDE, EME|-|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|FDE, EME|需先设置 `correct backward propagating modes` = `1`|
|`create 3d geometry by`|choice|`"extrusion" (0), "revolution" (1)`|Equation|-|
|`current flow direction`|choice|`"x", "y", "z"`|2D Rectangle|-|
|`custom`|number|-|Surface|-|
|`customized mesh type`|choice|`"maximum mesh size" (0), "equivalent index" (1, FDTD/RCWA), "mesh multiplier" (1, FDE/EME/FDFD/FDCharge)`|Mesh|-|
|`data offset in yee cell`|number (0/1) or string|-|Import|-|
|`data x points`|read-only|-|Import|只读（由导入的 nk 数据决定）|
|`data y points`|read-only|-|Import|只读（由导入的 nk 数据决定）|
|`data z points`|read-only|-|Import|只读（由导入的 nk 数据决定）|
|`desired sampling`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|只读（不可 `set`）|
|`detail`|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Sphere, Cone, Arc Waveguide, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Equation, Surface|-|
|`dimension`|choice|`FDTD: "2d" (0), "3d" (1), "2.5d" (25); FDFD: "2d" (0), "2.5d" (25); FDCharge: "2d x normal" (0), "2d y normal" (1), "2d z normal" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDCharge|-|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|DipoleSource, 3D solver, DipoleSource, 2D or 2.5D solver|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`display cells`|number (0/1) or string|-|EME|-|
|`distance from focus`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`distance from waist`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`distribution function`|choice|`"erfc" (0), "gaussian" (1)`|Diffusion Doping|-|
|`dopant type`|choice|`"p" (0), "n" (1)`|Constant Doping, Diffusion Doping|-|
|`dt`|read-only|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|只读（由网格与 `stability factor` 自动计算，不可 `set`）|
|`dx`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh：需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override x-axis mesh` = `1`；Import (`addimportnk`)：只读|
|`dy`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh：需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override y-axis mesh` = `1`；Import (`addimportnk`)：只读|
|`dz`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh：需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override z-axis mesh` = `1`；Import (`addimportnk`)：只读|
|`early shutoff`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`effective simulation region max`|read-only|-|RCWA|-|
|`effective simulation region span`|read-only|-|RCWA|-|
|`element type`|choice|`"polygon" (1), "rectangle" (2), "triangle" (3), "ellipse" (4), "circle" (5), "sector" (6), "sphere" (7), "linear waveguide" (8), "linear taper" (9), "circle ring" (10), "ellipse ring" (11), "arc waveguide" (12), "pyramid" (13), "cone" (14), "sidewall linear" (15), "sidewall arc" (16), "sidewall bezier" (17), "equation" (18), "2d polygon" (19), "2d rectangle" (20)`|Photonic Crystal|-|
|`elliptically orientation angle`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，先设置 `global polarization` = `1` 且 `polarization type` 为椭圆偏振（Left/Right Elliptically）|
|`elliptically u`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，先设置 `global polarization` = `1` 且 `polarization type` 为椭圆偏振|
|`elliptically v`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，先设置 `global polarization` = `1` 且 `polarization type` 为椭圆偏振|
|`enable c`|number (0/1)|-|2D Rectangle|-|
|`enable l`|number (0/1)|-|2D Rectangle|-|
|`enable mode expansion`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|-|
|`enable r`|number (0/1)|-|2D Rectangle|-|
|`end cell group`|array|-|EME|-|
|`end width`|number|-|Linear Waveguide, Linear Taper, Arc S-bend, Cosine S-bend, Sine S-bend|-|
|`energy conservation`|choice|`"none" (1), "make passive" (2), "conserve energy" (3)`|EME|-|
|`equation`|string|-|Surface|需先设置 `custom` = `1`|
|`equation 1`|string|-|Equation|-|
|`equation 2`|string|-|Equation|需先设置 `create 3d geometry by` = `"extrusion"` 且 `make nonsymmetric` = `1`|
|`equation length units`|choice|`"centimeter(cm)" / "cm" (1), "meter(m)" / "m" (2), "microns(um)" / "um" (3), "millimeter(mm)" / "mm" (4), "nanometers(nm)" / "nm" (5)`|Equation|-|
|`equivalent index x`|number|-|Mesh|仅在 FDTD / RCWA 求解器下可用；需先设置 `customized mesh type` = `"equivalent index"` 且 `override x-axis mesh` = `1`|
|`equivalent index y`|number|-|Mesh|仅在 FDTD / RCWA 求解器下可用；需先设置 `customized mesh type` = `"equivalent index"` 且 `override y-axis mesh` = `1`|
|`equivalent index z`|number|-|Mesh|仅在 FDTD / RCWA 求解器下可用；需先设置 `customized mesh type` = `"equivalent index"` 且 `override z-axis mesh` = `1`|
|`error control`|number|-|FDCharge|-|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`extend structure through pml`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`facets`|matrix|-|Planar Solid|需先设置 `vertices`（至少 3 个顶点）|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|-|
|`first rotation` (`rotation 1`)|number|-|全部基础 Structures（不含 Photonic Crystal）, Structure Group|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|全部基础 Structures（不含 Photonic Crystal）, Structure Group|-|
|`fit analytic materials`|number (0/1) or string|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1`|
|`fit central frequency`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit central wavelength`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit frequency maximum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit frequency minimum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit frequency span`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit materials with multi-coefficient model`|number (0/1) or string|-|RCWA|-|
|`fit sampled materials`|number (0/1) or string|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1`|
|`fit wavelength maximum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit wavelength minimum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fit wavelength span`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fixed type`|number|-|全部基础 Structures（不含 Photonic Crystal）|需在 **FDCharge** 求解器下，先设置求解器 `solver mode` = `"transient"` 且本结构 `is electrical contact` = `1`|
|`fixed voltage`|number|-|全部基础 Structures（不含 Photonic Crystal）|需在 **FDCharge** 求解器下，且先设置 `is electrical contact` = `1`|
|`force symmetric x mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`force symmetric y mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`force symmetric z mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`fractional wavelength offset for dispersion`|number|-|FDE, EME|-|
|`frequency`|number|-|FDFD (2D), FDFD (2.5D)|-|
|`frequency points`|number|-|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `multi-frequency field` = `1`|
|`frequency spacing`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器：需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器：需先设置 `base on source setting` = `0`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|全部 Sources|-|
|`gamma`|number|-|Photonic Crystal|需先设置 `lattice type` = `"Custom Lattice"`|
|`geometry type`|choice|`"directly defined" (0), "base on a structure" (1)`|Mesh|-|
|`global polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|仅在 3D 求解器下可用|
|`group spans`|array|-|EME|-|
|`guess value`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|需先设置 `use max refractive index` = `0`|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|-|
|`imported data from path`|string|-|ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|-|
|`incident angle`|choice|`"single" (1), "table" (2), "range" (3)`|RCWA|-|
|`incident angle table`|matrix|-|RCWA|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`incident mode`|number|-|FDTD (2.5D), FDFD (2.5D), ModeSource, 3D solver, ModeSource, 2D or 2.5D solver|-|
|`incident mode id`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|-|
|`index`|read-only|-|全部基础 Structures（不含 Photonic Crystal）|需先设置 `material` = `"<custom defined dielectric>"`（自定义电介质）；2D Rectangle / 2D Polygon 不支持设置 `index`|
|`integration shape`|choice|`"rectangular" (1), "circular" (2)`|FDE|需先设置 `calculate characteristic impedance` = `1`|
|`interface absolute positions`|array|-|RCWA|-|
|`interface position`|choice|`"absolute" (1), "reference" (2)`|RCWA|-|
|`interface reference positions`|array|-|RCWA|-|
|`is electrical contact`|number|-|全部基础 Structures（不含 Photonic Crystal）|仅在 **FDCharge** 求解器下可用|
|`iteration limit`|number|-|FDCharge|-|
|`junction width`|number|-|Diffusion Doping|-|
|`k vectors domain`|choice|`"circular" (1), "rectangular" (2)`|RCWA|-|
|`l`|number|-|2D Rectangle|-|
|`lattice type`|choice|`"square lattice" (1), "hexagonal lattice" (2), "custom lattice" (3)`|Photonic Crystal|-|
|`lattice vector angle`|number|-|RCWA|-|
|`layer repetition`|choice|`"none" / "no repetition" (1), "multiple" (2), "thickness" (3)`|RCWA|-|
|`layer repetition end interface`|array|-|RCWA|-|
|`layer repetition multiple`|array|-|RCWA|-|
|`layer repetition start interface`|array|-|RCWA|-|
|`layer repetition thickness`|array|-|RCWA|-|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|PlaneSource, 3D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, GaussianSource, 3D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|-|
|`local polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|仅在 3D 求解器下可用|
|`make ellipse`|number|-|Ellipse, Sector, Ellipse Ring, Sphere, Arc Waveguide|-|
|`make nonsymmetric`|number|-|Equation|需先设置 `create 3d geometry by` = `"extrusion"`（不能为 `"revolution"`）|
|`make nonuniform widths`|number|-|Ellipse Ring, Arc Waveguide|-|
|`mapping`|matrix|-|Assembly Group|-|
|`material`|string|-|全部基础 Structures（不含 Photonic Crystal）|Import (`addimportnk`) 导入 nk 数据后不可写（只读）|
|`material position`|choice|`"below surface" (1), "above surface" (2)`|Surface|-|
|`material sampling type`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`materials central frequency`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials central wavelength`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency maximum`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency minimum`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency span`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength maximum`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength minimum`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength span`|number|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`max coefficients`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`max number k vectors`|number|-|RCWA|-|
|`max number ku`|number|-|RCWA|需先设置 `k vectors domain` = `"rectangular"`|
|`max number kv`|number|-|RCWA|需先设置 `k vectors domain` = `"rectangular"`|
|`maximum frequency`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器：需先设置 `base on source setting` = `0`|
|`maximum phi`|number|-|RCWA|-|
|`maximum theta`|number|-|RCWA|-|
|`maximum tolerance gain`|number|-|FDE, EME|需先设置 `correct backward propagating modes` = `1`|
|`maximum wavelength`|number|-|全部 Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|光源：需先设置 `frequency/time domain` = `"frequency"` 且 `modulated gaussian wave` = `1`（非 CW）；监视器：需先设置 `base on source setting` = `0`|
|`mesh cells per wavelength at x`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh x definition type` 包含 cells per wavelength；2D 求解器需 X 轴有效|
|`mesh cells per wavelength at y`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh y definition type` 包含 cells per wavelength；2D 求解器需 Y 轴有效|
|`mesh cells per wavelength at z`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh z definition type` 包含 cells per wavelength；2D 求解器需 Z 轴有效|
|`mesh central wavelength`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh dx`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` 包含步长定义；2D 求解器需 X 轴在仿真平面内；EME 不能为传播轴|
|`mesh dy`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` 包含步长定义；2D 求解器需 Y 轴在仿真平面内；EME 不能为传播轴|
|`mesh dz`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` 包含步长定义；2D 求解器需 Z 轴在仿真平面内；EME 不能为传播轴|
|`mesh grading factor x`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"`；2D/EME 需 X 轴有效|
|`mesh grading factor y`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"`；2D/EME 需 Y 轴有效|
|`mesh grading factor z`|number|-|全部 Solvers|非 FDCharge 求解器需先设置 `mesh type` != `"auto nonuniform"`；2D/EME 需 Z 轴有效|
|`mesh multiplier x`|number|-|Mesh|仅在 FDE / EME / FDFD / FDCharge 求解器下可用；需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override x-axis mesh` = `1`|
|`mesh multiplier y`|number|-|Mesh|仅在 FDE / EME / FDFD / FDCharge 求解器下可用；需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override y-axis mesh` = `1`|
|`mesh multiplier z`|number|-|Mesh|仅在 FDE / EME / FDFD / FDCharge 求解器下可用；需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override z-axis mesh` = `1`|
|`mesh order`|number|-|全部基础 Structures（不含 Photonic Crystal）|需先设置 `override mesh order` = `1`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, RCWA|-|
|`mesh refinement subcells`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`mesh type`|choice|`FDTD: "auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3); RCWA: "auto" (1), "custom" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), RCWA|-|
|`mesh wavelength maximum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength minimum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength span`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|全部 Solvers|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|全部 Solvers|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|全部 Solvers|-|
|`min mesh size`|number|-|全部 Solvers|-|
|`min sampling per cycle`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|-|
|`minimum frequency`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器：需先设置 `base on source setting` = `0`|
|`minimum phi`|number|-|RCWA|-|
|`minimum theta`|number|-|RCWA|-|
|`minimum wavelength`|number|-|全部 Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|光源：需先设置 `frequency/time domain` = `"frequency"` 且 `modulated gaussian wave` = `1`（非 CW）；监视器：需先设置 `base on source setting` = `0`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`modes`|array|-|EME|-|
|`modulated gaussian wave`|number (0/1) or string|-|全部 Sources|-|
|`multi-frequency field`|number (0/1) or string|-|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`na`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`name`|string|-|全部 FD 对象|-|
|`narrow bandwidth`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`norm length`|number|-|FDCharge|-|
|`not uniform scaling`|number (0/1) or string|-|Import|-|
|`number of cell groups`|number|-|EME|-|
|`number of mesh cells cells x`|number|-|全部 Solvers|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` = `"number of mesh cells"`；2D/EME 需 X 轴有效|
|`number of mesh cells cells y`|number|-|全部 Solvers|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` = `"number of mesh cells"`；2D/EME 需 Y 轴有效|
|`number of mesh cells cells z`|number|-|全部 Solvers|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` = `"number of mesh cells"`；2D/EME 需 Z 轴有效|
|`number of modes`|number|-|EME|-|
|`number of periodic groups`|number|-|EME|-|
|`number of plane waves`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`number of samples`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`number of trial modes`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`numerical divergence`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`nyquist limit`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|只读（不可 `set`）|
|`offset from center`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`opacity` (`alpha`)|number|-|全部基础 Structures（不含 Photonic Crystal）|需先设置 `override default transparency` = `1`|
|`order 1`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，先设置 `local polarization` = `1`|
|`order 2`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，先设置 `local polarization` = `1`|
|`orientation`|choice|`"s vs x,y" (1), "s vs x,z" (2), "s vs y,z" (3)`|Surface|-|
|`override bandwidth for mesh generation`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`override default transparency` (`override color opacity from material database`)|number|-|全部基础 Structures（不含 Photonic Crystal）|-|
|`override materials frequency range`|number (0/1) or string|-|RCWA|需先设置 `fit materials with multi-coefficient model` = `1`|
|`override mesh order`|number (0/1) or string|-|全部基础 Structures（不含 Photonic Crystal）|-|
|`override x-axis mesh`|number|-|Mesh|-|
|`override y-axis mesh`|number|-|Mesh|-|
|`override z-axis mesh`|number|-|Mesh|-|
|`parameters`|string list|-|Assembly Group|-|
|`per # of dt`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|只读（由 `min sampling per cycle` 自动决定）|
|`per # of dx`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor|监视器需先设置 `spatial type` 包含 X 方向（不能为 Point / Linear Y / Linear Z / 2D X-normal）|
|`per # of dy`|number|-|Port Group, 3D or 2.5D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor|监视器需先设置 `spatial type` 包含 Y 方向（不能为 Point / Linear X / Linear Z / 2D Y-normal）；Port Group 需 3D/2.5D 求解器|
|`per # of dz`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor|监视器需先设置 `spatial type` 包含 Z 方向（不能为 Point / Linear X / Linear Y / 2D Z-normal）|
|`per time steps`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`periods`|array|-|EME|-|
|`phase shift`|number|-|全部 Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|DipoleSource, 3D solver, PlaneSource, 3D solver, TFSFSource, 3D solver, ModeSource, 3D solver, GaussianSource, 3D solver, ImportSource, 3D solver, ModePort, 3D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver|仅在 3D 求解器（`dimension` = `"3d"`）下可用|
|`phi points`|number|-|RCWA|-|
|`pml alpha`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|需先将 `boundary conditions x min` 或 `boundary conditions x max` 设为 `"PML"`（且 2D 下 X 轴有效）|
|`pml cells x1` (`pml cells x min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml cells x2` (`pml cells x max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml cells y`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|需先将 `boundary conditions y min` 或 `boundary conditions y max` 设为 `"PML"`（且 2D 下 Y 轴有效）|
|`pml cells y1` (`pml cells y min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml cells y2` (`pml cells y max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml cells z`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|需先将 `boundary conditions z min` 或 `boundary conditions z max` 设为 `"PML"`（且 2D 下 Z 轴有效）|
|`pml cells z1` (`pml cells z min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml cells z2` (`pml cells z max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`pml kappa`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|求解器：需先设置 `pml profile type` = `"custom"`；模式光源/端口/模式展开监视器：需先设置 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|求解器：需先设置 `pml profile type` = `"custom"`；模式光源/端口/模式展开监视器：需先设置 `advanced pml settings` = `1`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`pml sigma`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|求解器：需先设置 `pml profile type` = `"custom"`；模式光源/端口/模式展开监视器：需先设置 `advanced pml settings` = `1`|
|`polarization`|choice|`"te" (1), "tm" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|FDTD 下需先设置 `dimension` != `"3d"`（即 2D 或 2.5D）|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|PlaneSource, 3D solver, GaussianSource, 3D solver|需在 3D 求解器下，并先通过 `global polarization` = `1` 或 `local polarization` = `1` 选择偏振区域|
|`poles of bezier curve` (`poles`)|matrix|-|Sidewall Bezier|-|
|`polynomial`|number|-|Surface|-|
|`port location`|choice|`"left" (1), "right" (2)`|EMEPort|-|
|`propagation axis`|choice|`"x" (1), "y" (2), "z" (3)`|RCWA|-|
|`propagation direction`|choice|`"forward" (1), "backward" (2), "both" (3)`|RCWA|-|
|`propagation direction resolution`|number|-|EMEProfileMonitor|-|
|`pulse offset`|number|-|全部 Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|需先设置 `frequency/time domain` = `"time"` 且 `modulated gaussian wave` = `1`（非 CW）|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|全部 Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|需先设置 `frequency/time domain` = `"time"` 且 `modulated gaussian wave` = `1`（非 CW）|
|`pulse width`|number|-|全部 Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|需先设置 `frequency/time domain` = `"time"` 且 `modulated gaussian wave` = `1`（非 CW）|
|`px`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|-|
|`py`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|-|
|`pz`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|-|
|`r`|number|-|2D Rectangle|-|
|`radius` (`outer radius (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Sphere, Arc Waveguide, Sidewall Arc, FDE|FDE：需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`；几何结构：无前置条件|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Ellipse, Sector, Ellipse Ring, Sphere, Arc Waveguide|需先设置 `make ellipse` = `1`|
|`radius 3`|number|-|Sphere|需先设置 `make ellipse` = `1`|
|`radius of curvature`|number|-|Surface|需先设置 `conic` = `1`|
|`real-time display of slice fields`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`record data in pml`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, ModeMonitor|-|
|`record surface conductivity`|number (0/1) or string|-|IndexMonitor, IndexMonitor (EME), ModeMonitor|-|
|`ref concentration`|number|-|Diffusion Doping|-|
|`report field amplitudes`|number (0/1) or string|-|RCWA|-|
|`report grating characterization`|number (0/1) or string|-|RCWA|-|
|`report grating orders`|number (0/1) or string|-|RCWA|-|
|`report grating power`|number (0/1) or string|-|RCWA|-|
|`report index`|number (0/1) or string|-|RCWA|-|
|`report mode amplitudes`|read-only|-|RCWA|当前版本只读|
|`report tangent vector field`|read-only|-|RCWA|当前版本只读|
|`rotation offset`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`sample time`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `save thransient fields sample time` = `1`|
|`sample time steps`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `save thransient fields sample time` = `1`|
|`sample time steps match auto shutoff`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `save thransient fields sample time` = `1`|
|`sample type`|choice|`"step" (1), "time" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `save thransient fields sample time` = `1`|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`sampling frequency`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|只读（不可 `set`）|
|`sampling rate`|read-only|-|TimeMonitor|只读（不可 `set`）|
|`save thransient fields sample time`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`scene view type`|read-only|-|全部内置 Structures（不含 Photonic Crystal / Planar Solid / Import / Surface / General / BRep）|只读（创建时的视图平面决定，不可 `set`）|
|`second rotation` (`rotation 2`)|number|-|全部基础 Structures（不含 Photonic Crystal）, Structure Group|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|全部基础 Structures（不含 Photonic Crystal）, Structure Group|-|
|`selected mode indices`|array|-|ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|-|
|`selectmode`|number or array|-|ModePort, 3D solver, ModePort, 2D or 2.5D solver|-|
|`set simulation bandwidth`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`set slab mode wavelength`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`set undefined terms to`|choice|`"zero" (1), "maximum" (2)`|Surface|-|
|`setup script` (`script`)|string|-|Structure Group, Analysis Group|-|
|`shutter toff`|number|-|FDCharge|需先设置 `solver mode` = `"transient"`（不能为 `"dc"`）|
|`shutter ton`|number|-|FDCharge|需先设置 `solver mode` = `"transient"`（不能为 `"dc"`）|
|`shutter tslew`|number|-|FDCharge|需先设置 `solver mode` = `"transient"`（不能为 `"dc"`）|
|`shuttermode`|choice|`"on" (1), "step on" (2), "step off" (3), "pulse on" (4), "pulse off" (5)`|FDCharge|-|
|`sidewall angle` (`base angle`)|number|-|Sidewall Linear, Sidewall Arc, Sidewall Bezier|-|
|`simulation central wavelength`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `override bandwidth for mesh generation` = `1`|
|`simulation region`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3), "3d" (4)`|RCWA|-|
|`simulation time`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`simulation wavelength maximum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength minimum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength span`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|需先设置 `set simulation bandwidth` = `1`|
|`slab mode wavelength`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"` 且 `set slab mode wavelength` = `1`|
|`slab mode wavelength span`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`、`broad bandwidth` = `1` 且 `set slab mode wavelength` = `1`|
|`slab x pos`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`slab y pos`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`slab z pos`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`snap pec to yee cell boundary`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`solver dimension`|choice|`0 (Point), 1 (LinearX), 2 (LinearY), 3 (LinearZ), 4 (2DXNormal), 5 (2DYNormal), 6 (2DZNormal), 7 (3D)`|FDCharge|-|
|`solver mode`|choice|`"steady state" / "dc" (0), "transient" (1)`|FDCharge|-|
|`solver spatial type`|choice|`FDTD/FDFD: "2d x/y/z normal" (1-3); FDE: "linear x/y/z:... prop" (1-6), "2d x/y/z normal" (7-9); EME: "2d xy/yz/zx plane: ... prop" (1-6), "3d: x/y/z prop" (7-9)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|FDTD 下需先设置 `dimension` != `"3d"`|
|`source face`|choice|`"x upper" (0), "y upper" (1), "z upper" (2), "x lower" (3), "y lower" (4), "z lower" (5)`|Diffusion Doping|-|
|`span angle` (`theta span (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Arc Waveguide, Sidewall Arc|-|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, ModeMonitor|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor|-|
|`stability factor`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`start`|read-only|-|EME|只读（不可 `set`）|
|`start angle` (`theta start (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Arc Waveguide, Sidewall Arc|-|
|`start cell group`|array|-|EME|-|
|`start time`|number|-|TimeMonitor|-|
|`start width`|number|-|Linear Waveguide, Linear Taper, Arc S-bend, Cosine S-bend, Sine S-bend|-|
|`stop`|read-only|-|EME|只读（不可 `set`）|
|`stop time`|number|-|TimeMonitor|需先设置 `stop time type` = `"set stop time"`|
|`stop time type`|choice|`"end of simulation" (1), "set stop time" (2)`|TimeMonitor|-|
|`structure`|string|-|Mesh|需先设置 `geometry type` = `"base on a structure"`|
|`surface units`|choice|`"meter(m)" / "m" (1), "microns(um)" / "um" (2), "nanometers(nm)" / "nm" (3)`|Surface|-|
|`te`|number (0/1) or string|-|FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), EME|仅在 2D / 2.5D 求解器下可用（需先设置 `dimension` = `"2d"` / `"2.5d"`，或 EME 设为 2D `solver spatial type`）|
|`temperature`|number|-|FDCharge|-|
|`test position`|matrix|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`theta points`|number|-|RCWA|-|
|`theta spacing`|choice|`"linear" (1), "cosine" (2)`|RCWA|-|
|`third rotation` (`rotation 3`)|number|-|全部基础 Structures（不含 Photonic Crystal）, Structure Group|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|全部基础 Structures（不含 Photonic Crystal）, Structure Group|-|
|`threshold for pml mode removal`|number|-|FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|模式光源/端口/模式展开监视器：需先设置 `automatically remove pml modes` = `1`|
|`timestep`|number|-|FDCharge|需先设置 `solver mode` = `"transient"`（不能为 `"dc"`）|
|`tm`|number (0/1) or string|-|FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), EME|仅在 2D / 2.5D 求解器下可用（需先设置 `dimension` = `"2d"` / `"2.5d"`，或 EME 设为 2D `solver spatial type`）|
|`tolerance`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`tolerance 1`|number|-|EME|-|
|`tolerance 2`|number|-|EME|-|
|`tolerance 3`|number|-|EME|-|
|`top make ellipse`|number (0/1) or string|-|Cone|-|
|`top radius`|number|-|Cone|-|
|`top radius 2`|number|-|Cone|需先设置 `top make ellipse` = `1`|
|`top x span`|number|-|Pyramid|仅在 `scene view type` 为 XY 或 ZX 视图时可用|
|`top y span`|number|-|Pyramid|仅在 `scene view type` 为 XY 或 ZY 视图时可用|
|`top z span`|number|-|Pyramid|仅在 `scene view type` 为 ZY 或 ZX 视图时可用|
|`total mode`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`total modes`|number|-|FDTD (2.5D), FDFD (2.5D)|需先设置 `dimension` = `"2.5d"`|
|`totaltime`|number|-|FDCharge|需先设置 `solver mode` = `"transient"`（不能为 `"dc"`）|
|`transient voltage matrix`|matrix|-|全部基础 Structures（不含 Photonic Crystal）|需在 **FDCharge** 求解器下，先设置求解器 `solver mode` = `"transient"`、本结构 `is electrical contact` = `1` 且 `fixed type` = `1`（瞬态电压）|
|`type`|read-only|-|全部 FD 对象|只读（不可 `set`）|
|`u0`|number|-|Surface|-|
|`use complex field fdtd`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|-|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|-|
|`use li factorization`|number (0/1) or string|-|RCWA|仅在 2D RCWA（`simulation region` != 3D）下可写|
|`use max refractive index`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|FDFPMonitor 中需先设置 `enable mode expansion` = `1`|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|全部 Structures, 全部 Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|-|
|`use scalar approximation`|number (0/1) or string|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`use tangent vector field`|read-only|-|RCWA|当前版本只读|
|`use thin lens`|number (0/1) or string|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`use wavelength spacing`|number (0/1) or string|-|RCWA|-|
|`user's polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|仅在 3D 求解器下可用|
|`using source angle`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|需先将至少一对边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"`|
|`v0`|number|-|Surface|-|
|`vertices`|matrix|-|Polygon, Triangle, Planar Solid, 2D Polygon|-|
|`waist width`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|-|
|`wavelength`|number|-|FDFD (2D), FDFD (2.5D), FDCharge|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器（非 Port Group / RCWA）：需先设置 `base on source setting` = `0`|
|`wavelength spacing`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|监视器：需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|全部 Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|光源：需先设置 `frequency/time domain` = `"frequency"` 且 `modulated gaussian wave` = `1`（非 CW）；监视器：需先设置 `base on source setting` = `0`|
|`width`|number|-|Circle Ring, Ellipse Ring, Arc Waveguide|-|
|`width 2`|number|-|Ellipse Ring, Arc Waveguide|需先设置 `make nonuniform widths` = `1`|
|`x grid custom`|array|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 X 方向且 `x grid spacing` = `"custom"`|
|`x grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|需先设置 `spatial type` 包含 X 方向（Linear X / 2D Y-normal / 2D Z-normal / 3D）|
|`x max`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`x min`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`x number points`|number|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 X 方向且 `x grid spacing` = `"uniform"`|
|`x pos` (`x`)|number|-|全部 Structures, 全部 Solvers, 全部 Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|-|
|`x scale`|number|-|Import|-|
|`x span`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`x1`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 X 法向）|
|`x2`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 X 法向）|
|`y grid custom`|array|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 Y 方向且 `y grid spacing` = `"custom"`|
|`y grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|需先设置 `spatial type` 包含 Y 方向（Linear Y / 2D X-normal / 2D Z-normal / 3D）|
|`y max`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`y min`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`y number points`|number|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 Y 方向且 `y grid spacing` = `"uniform"`|
|`y pos` (`y`)|number|-|全部 Structures, 全部 Solvers, 全部 Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|-|
|`y scale`|number|-|Import|-|
|`y span`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`y1`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 Y 法向）|
|`y2`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 Y 法向）|
|`z grid custom`|array|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 Z 方向且 `z grid spacing` = `"custom"`|
|`z grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|需先设置 `spatial type` 包含 Z 方向（Linear Z / 2D X-normal / 2D Y-normal / 3D）|
|`z max`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`z min`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`z number points`|number|-|RCWAFieldMonitor|需先设置 `spatial type` 包含 Z 方向且 `z grid spacing` = `"uniform"`|
|`z pos` (`z`)|number|-|全部 Structures, 全部 Solvers, 全部 Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|-|
|`z scale`|number|-|Import|-|
|`z span`|number|-|全部 Solvers, 全部 Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|受对象视图平面 (`scene view type`) / 求解器维度 (`dimension`, `solver spatial type`) / 监视器 `spatial type` 制约；EMEPort 传播轴方向不可写|
|`z1`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 Z 法向）|
|`z2`|number|-|FDE|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"`（且 `solver spatial type` 不为 Z 法向）|
|`zero plane`|choice|`"lower edge" (1), "upper edge" (2)`|Surface|-|
