---
title: Object Properties Alphabetical List
description: Alphabetical index of all script get/set parameters (keys), listing applicable objects and prerequisite keys required before calling set.
keywords: Object properties,Key,Parameter,prerequisites,get,set,FDTD,FDFD,FDE,EME,RCWA,FDCharge
businessId: Script-Commands_object-properties-alphabetical
language: en-US
sort:
published: true
date: 2026-12-17T01:50:00.000Z
tags: Script
editor: markdown
dateCreated: 2026-12-17T01:50:00.000Z
---

# Object Properties Alphabetical List

**Parameter-centric index of all object properties supported by `get` / `set`, showing which objects each key applies to and which prerequisite keys must be set first.**

- Keys are sorted in case-insensitive alphabetical order; accepted script aliases are shown in parentheses.
- Properties marked as read-only can be queried with `get` but cannot be modified with `set`.
- For the object-centric table, see [Object Properties List by Object](object-properties-list.md).

|Parameter (Key)|Value Type|Options|Applicable objects|Prerequisites (keys to set first)|
|:---|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|None|
|`2d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|None|
|`3d`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|None|
|`a`|number|-|Photonic Crystal|None|
|`accuracy level`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|FDE, EME|Set `correct backward propagating modes` = `1` first|
|`advanced pml settings`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`allow custom fde settings`|number (0/1) or string|-|EME|None|
|`alpha`|number|-|Photonic Crystal|Set `lattice type` = `"Custom Lattice"` first|
|`amplitude`|number|-|All Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver|None|
|`analysis script`|string|-|Analysis Group|None|
|`analysis type`|choice|`"model analysis" (1), "frequency sweep analysis" (2)`|FDE|FDE solver only; available in Run/Analysis layout|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|All Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`angle phi`|number|-|RCWA|None|
|`angle theta`|number|-|RCWA|None|
|`apodization center`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|Set `apodization type` != `"none"` first|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|None|
|`apodization time width`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|Set `apodization type` != `"none"` first|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|None|
|`as source port`|string|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|None|
|`as source port id`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|None|
|`auto scale pml parameters`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`auto shutoff maximum threshold`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `numerical divergence` = `1` first|
|`auto shutoff ratio`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `early shutoff` = `1` first|
|`automatically remove pml modes`|number (0/1) or string|-|FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`b`|number|-|Photonic Crystal|Set `lattice type` = `"Custom Lattice"` first|
|`background index`|number|-|All Solvers|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|All Solvers|None|
|`bandwidth`|number|-|All Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|Sources: set `frequency/time domain` = `"time"`, `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` first|
|`base on source setting`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`beta`|number|-|Photonic Crystal|Set `lattice type` = `"Custom Lattice"` first|
|`bloch kx`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|Set a `"Bloch"` boundary condition and `using source angle` = `0` first (X active in 2D)|
|`bloch ky`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|Set a `"Bloch"` boundary condition and `using source angle` = `0` first (`dimension` = `"3d"` / Y active)|
|`bloch kz`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|Set a `"Bloch"` boundary condition and `using source angle` = `0` first (Z active in 2D)|
|`bottom make ellipse`|number (0/1) or string|-|Cone|None|
|`bottom radius`|number|-|Cone|None|
|`bottom radius 2`|number|-|Cone|Set `bottom make ellipse` = `1` first|
|`bottom width` (`base width`)|number|-|Sidewall Linear, Sidewall Arc, Sidewall Bezier|None|
|`bottom x span`|number|-|Pyramid|Available only when `scene view type` is XY or ZX|
|`bottom y span`|number|-|Pyramid|Available only when `scene view type` is XY or ZY|
|`bottom z span`|number|-|Pyramid|Available only when `scene view type` is ZY or ZX|
|`boundary conditions x max` (`bct x max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|None|
|`boundary conditions x min` (`bct x min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|None|
|`boundary conditions y max` (`bct y max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|None|
|`boundary conditions y min` (`bct y min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, EMEPort|None|
|`boundary conditions z max` (`bct z max`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`boundary conditions z min` (`bct z min`)|choice|`FDTD/FDFD: "pml" (1), "periodic"/"pbc" (2), "metal"/"pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7); FDE/EME: same without "bloch"`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`broad bandwidth`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`buffer`|number|-|Mesh|Set `geometry type` = `"base on a structure"` first|
|`c`|number|-|Photonic Crystal, 2D Rectangle|None|
|`calculate characteristic impedance`|number (0/1) or string|-|FDE|None|
|`calculate group index`|number (0/1) or string|-|FDE, EME|None|
|`cells`|array|-|EME|None|
|`cells x`|number|-|All Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|None|
|`cells y`|number|-|All Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|None|
|`cells z`|number|-|All Sources, Photonic Crystal, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|None|
|`center end x`|number|-|Sidewall Linear|Available only in XY `scene view type`|
|`center end y`|number|-|Sidewall Linear|Available only in ZY `scene view type`|
|`center end z`|number|-|Sidewall Linear|Available only in ZX `scene view type`|
|`center start x`|number|-|Sidewall Linear|Available only in XY `scene view type`|
|`center start y`|number|-|Sidewall Linear|Available only in ZY `scene view type`|
|`center start z`|number|-|Sidewall Linear|Available only in ZX `scene view type`|
|`center x`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first|
|`center x pos`|number|-|Sidewall Linear|Available only in ZX `scene view type`|
|`center y`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first|
|`center y pos`|number|-|Sidewall Linear|Available only in XY `scene view type`|
|`center z pos`|number|-|Sidewall Linear|Available only in ZY `scene view type`|
|`central frequency`|number|-|All Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Sources: set `frequency/time domain` = `"time"` first; Monitors: set `base on source setting` = `0` first|
|`central wavelength`|number|-|All Sources, EME, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Sources: set `frequency/time domain` = `"frequency"` first; Monitors: set `base on source setting` = `0` first|
|`coefficients`|matrix|-|Surface|Set `polynomial` = `1` first|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|None|
|`concentration`|number|-|Constant Doping, Diffusion Doping|None|
|`conic`|number|-|Surface|None|
|`conic constant`|number|-|Surface|Set `conic` = `1` first|
|`continuous wave`|number (0/1) or string|-|All Sources|None|
|`correct backward propagating modes`|number (0/1) or string|-|FDE, EME|None|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|FDE, EME|Set `correct backward propagating modes` = `1` first|
|`create 3d geometry by`|choice|`"extrusion" (0), "revolution" (1)`|Equation|None|
|`current flow direction`|choice|`"x", "y", "z"`|2D Rectangle|None|
|`custom`|number|-|Surface|None|
|`customized mesh type`|choice|`"maximum mesh size" (0), "equivalent index" (1, FDTD/RCWA), "mesh multiplier" (1, FDE/EME/FDFD/FDCharge)`|Mesh|None|
|`data offset in yee cell`|number (0/1) or string|-|Import|None|
|`data x points`|read-only|-|Import|Read-only (determined by imported nk data)|
|`data y points`|read-only|-|Import|Read-only (determined by imported nk data)|
|`data z points`|read-only|-|Import|Read-only (determined by imported nk data)|
|`desired sampling`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|Read-only (cannot be set)|
|`detail`|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Sphere, Cone, Arc Waveguide, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Equation, Surface|None|
|`dimension`|choice|`FDTD: "2d" (0), "3d" (1), "2.5d" (25); FDFD: "2d" (0), "2.5d" (25); FDCharge: "2d x normal" (0), "2d y normal" (1), "2d z normal" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDCharge|None|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|DipoleSource, 3D solver, DipoleSource, 2D or 2.5D solver|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`display cells`|number (0/1) or string|-|EME|None|
|`distance from focus`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`distance from waist`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`distribution function`|choice|`"erfc" (0), "gaussian" (1)`|Diffusion Doping|None|
|`dopant type`|choice|`"p" (0), "n" (1)`|Constant Doping, Diffusion Doping|None|
|`dt`|read-only|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Read-only (auto-computed from mesh and `stability factor`)|
|`dx`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh: set `customized mesh type` = `"maximum mesh size"` and `override x-axis mesh` = `1` first; Import (`addimportnk`): read-only|
|`dy`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh: set `customized mesh type` = `"maximum mesh size"` and `override y-axis mesh` = `1` first; Import (`addimportnk`): read-only|
|`dz`|number (Mesh) / read-only (Import)|-|Import, Mesh|Mesh: set `customized mesh type` = `"maximum mesh size"` and `override z-axis mesh` = `1` first; Import (`addimportnk`): read-only|
|`early shutoff`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`effective simulation region max`|read-only|-|RCWA|None|
|`effective simulation region span`|read-only|-|RCWA|None|
|`element type`|choice|`"polygon" (1), "rectangle" (2), "triangle" (3), "ellipse" (4), "circle" (5), "sector" (6), "sphere" (7), "linear waveguide" (8), "linear taper" (9), "circle ring" (10), "ellipse ring" (11), "arc waveguide" (12), "pyramid" (13), "cone" (14), "sidewall linear" (15), "sidewall arc" (16), "sidewall bezier" (17), "equation" (18), "2d polygon" (19), "2d rectangle" (20)`|Photonic Crystal|None|
|`elliptically orientation angle`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `global polarization` = `1` and elliptical `polarization type` first|
|`elliptically u`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `global polarization` = `1` and elliptical `polarization type` first|
|`elliptically v`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `global polarization` = `1` and elliptical `polarization type` first|
|`enable c`|number (0/1)|-|2D Rectangle|None|
|`enable l`|number (0/1)|-|2D Rectangle|None|
|`enable mode expansion`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|None|
|`enable r`|number (0/1)|-|2D Rectangle|None|
|`end cell group`|array|-|EME|None|
|`end width`|number|-|Linear Waveguide, Linear Taper, Arc S-bend, Cosine S-bend, Sine S-bend|None|
|`energy conservation`|choice|`"none" (1), "make passive" (2), "conserve energy" (3)`|EME|None|
|`equation`|string|-|Surface|Set `custom` = `1` first|
|`equation 1`|string|-|Equation|None|
|`equation 2`|string|-|Equation|Set `create 3d geometry by` = `"extrusion"` and `make nonsymmetric` = `1` first|
|`equation length units`|choice|`"centimeter(cm)" / "cm" (1), "meter(m)" / "m" (2), "microns(um)" / "um" (3), "millimeter(mm)" / "mm" (4), "nanometers(nm)" / "nm" (5)`|Equation|None|
|`equivalent index x`|number|-|Mesh|FDTD / RCWA only; set `customized mesh type` = `"equivalent index"` and `override x-axis mesh` = `1` first|
|`equivalent index y`|number|-|Mesh|FDTD / RCWA only; set `customized mesh type` = `"equivalent index"` and `override y-axis mesh` = `1` first|
|`equivalent index z`|number|-|Mesh|FDTD / RCWA only; set `customized mesh type` = `"equivalent index"` and `override z-axis mesh` = `1` first|
|`error control`|number|-|FDCharge|None|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`extend structure through pml`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`facets`|matrix|-|Planar Solid|Set `vertices` first (at least 3 vertices)|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|None|
|`first rotation` (`rotation 1`)|number|-|All primitive Structures (except Photonic Crystal), Structure Group|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|All primitive Structures (except Photonic Crystal), Structure Group|None|
|`fit analytic materials`|number (0/1) or string|-|RCWA|Set `fit materials with multi-coefficient model` = `1` first|
|`fit central frequency`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit central wavelength`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit frequency maximum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit frequency minimum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit frequency span`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit materials with multi-coefficient model`|number (0/1) or string|-|RCWA|None|
|`fit sampled materials`|number (0/1) or string|-|RCWA|Set `fit materials with multi-coefficient model` = `1` first|
|`fit wavelength maximum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit wavelength minimum`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fit wavelength span`|number|-|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fixed type`|number|-|All primitive Structures (except Photonic Crystal)|Requires **FDCharge** solver with `solver mode` = `"transient"` and `is electrical contact` = `1`|
|`fixed voltage`|number|-|All primitive Structures (except Photonic Crystal)|Requires **FDCharge** solver and `is electrical contact` = `1`|
|`force symmetric x mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`force symmetric y mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`force symmetric z mesh`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`fractional wavelength offset for dispersion`|number|-|FDE, EME|None|
|`frequency`|number|-|FDFD (2D), FDFD (2.5D)|None|
|`frequency points`|number|-|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `multi-frequency field` = `1` first|
|`frequency spacing`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors: set `base on source setting` = `0` first|
|`frequency span`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors: set `base on source setting` = `0` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|All Sources|None|
|`gamma`|number|-|Photonic Crystal|Set `lattice type` = `"Custom Lattice"` first|
|`geometry type`|choice|`"directly defined" (0), "base on a structure" (1)`|Mesh|None|
|`global polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|Available only in 3D solver|
|`group spans`|array|-|EME|None|
|`guess value`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Set `use max refractive index` = `0` first|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, RCWAFieldMonitor|None|
|`imported data from path`|string|-|ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|None|
|`incident angle`|choice|`"single" (1), "table" (2), "range" (3)`|RCWA|None|
|`incident angle table`|matrix|-|RCWA|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`incident mode`|number|-|FDTD (2.5D), FDFD (2.5D), ModeSource, 3D solver, ModeSource, 2D or 2.5D solver|None|
|`incident mode id`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, EME Port Group|None|
|`index`|read-only|-|All primitive Structures (except Photonic Crystal)|Set `material` = `"<custom defined dielectric>"` first; not writable on 2D Rectangle / 2D Polygon|
|`integration shape`|choice|`"rectangular" (1), "circular" (2)`|FDE|Set `calculate characteristic impedance` = `1` first|
|`interface absolute positions`|array|-|RCWA|None|
|`interface position`|choice|`"absolute" (1), "reference" (2)`|RCWA|None|
|`interface reference positions`|array|-|RCWA|None|
|`is electrical contact`|number|-|All primitive Structures (except Photonic Crystal)|Only available under the **FDCharge** solver|
|`iteration limit`|number|-|FDCharge|None|
|`junction width`|number|-|Diffusion Doping|None|
|`k vectors domain`|choice|`"circular" (1), "rectangular" (2)`|RCWA|None|
|`l`|number|-|2D Rectangle|None|
|`lattice type`|choice|`"square lattice" (1), "hexagonal lattice" (2), "custom lattice" (3)`|Photonic Crystal|None|
|`lattice vector angle`|number|-|RCWA|None|
|`layer repetition`|choice|`"none" / "no repetition" (1), "multiple" (2), "thickness" (3)`|RCWA|None|
|`layer repetition end interface`|array|-|RCWA|None|
|`layer repetition multiple`|array|-|RCWA|None|
|`layer repetition start interface`|array|-|RCWA|None|
|`layer repetition thickness`|array|-|RCWA|None|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|PlaneSource, 3D solver, TFSFSource, 3D solver, TFSFSource, 2D or 2.5D solver, GaussianSource, 3D solver, ImportSource, 3D solver, ImportSource, 2D or 2.5D solver|None|
|`local polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|Available only in 3D solver|
|`make ellipse`|number|-|Ellipse, Sector, Ellipse Ring, Sphere, Arc Waveguide|None|
|`make nonsymmetric`|number|-|Equation|Requires `create 3d geometry by` = `"extrusion"` (not `"revolution"`)|
|`make nonuniform widths`|number|-|Ellipse Ring, Arc Waveguide|None|
|`mapping`|matrix|-|Assembly Group|None|
|`material`|string|-|All primitive Structures (except Photonic Crystal)|Read-only on Import (`addimportnk`) after nk data is imported|
|`material position`|choice|`"below surface" (1), "above surface" (2)`|Surface|None|
|`material sampling type`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`materials central frequency`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials central wavelength`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency maximum`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency minimum`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency span`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength maximum`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength minimum`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength span`|number|-|RCWA|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`max coefficients`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`max number k vectors`|number|-|RCWA|None|
|`max number ku`|number|-|RCWA|Set `k vectors domain` = `"rectangular"` first|
|`max number kv`|number|-|RCWA|Set `k vectors domain` = `"rectangular"` first|
|`maximum frequency`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors: set `base on source setting` = `0` first|
|`maximum phi`|number|-|RCWA|None|
|`maximum theta`|number|-|RCWA|None|
|`maximum tolerance gain`|number|-|FDE, EME|Set `correct backward propagating modes` = `1` first|
|`maximum wavelength`|number|-|All Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Sources: set `frequency/time domain` = `"frequency"` and `modulated gaussian wave` = `1` (non-CW); Monitors: set `base on source setting` = `0` first|
|`mesh cells per wavelength at x`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `mesh type` = `"semi-auto nonuniform"` and `mesh x definition type` to cells-per-wavelength mode; X must be active in 2D|
|`mesh cells per wavelength at y`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `mesh type` = `"semi-auto nonuniform"` and `mesh y definition type` to cells-per-wavelength mode; Y must be active in 2D|
|`mesh cells per wavelength at z`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `mesh type` = `"semi-auto nonuniform"` and `mesh z definition type` to cells-per-wavelength mode; Z must be active in 2D|
|`mesh central wavelength`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `override bandwidth for mesh generation` = `1` first|
|`mesh dx`|number|-|All Solvers|Non-FDCharge: set `mesh type` != `"auto nonuniform"` and matching `mesh x definition type`; X must be active in 2D/EME|
|`mesh dy`|number|-|All Solvers|Non-FDCharge: set `mesh type` != `"auto nonuniform"` and matching `mesh y definition type`; Y must be active in 2D/EME|
|`mesh dz`|number|-|All Solvers|Non-FDCharge: set `mesh type` != `"auto nonuniform"` and matching `mesh z definition type`; Z must be active in 2D/EME|
|`mesh grading factor x`|number|-|All Solvers|Non-FDCharge: requires `mesh type` != `"auto nonuniform"`; X must be active in 2D/EME|
|`mesh grading factor y`|number|-|All Solvers|Non-FDCharge: requires `mesh type` != `"auto nonuniform"`; Y must be active in 2D/EME|
|`mesh grading factor z`|number|-|All Solvers|Non-FDCharge: requires `mesh type` != `"auto nonuniform"`; Z must be active in 2D/EME|
|`mesh multiplier x`|number|-|Mesh|FDE / EME / FDFD / FDCharge only; set `customized mesh type` = `"mesh multiplier"` and `override x-axis mesh` = `1` first|
|`mesh multiplier y`|number|-|Mesh|FDE / EME / FDFD / FDCharge only; set `customized mesh type` = `"mesh multiplier"` and `override y-axis mesh` = `1` first|
|`mesh multiplier z`|number|-|Mesh|FDE / EME / FDFD / FDCharge only; set `customized mesh type` = `"mesh multiplier"` and `override z-axis mesh` = `1` first|
|`mesh order`|number|-|All primitive Structures (except Photonic Crystal)|Set `override mesh order` = `1` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, RCWA|None|
|`mesh refinement subcells`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`mesh type`|choice|`FDTD: "auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3); RCWA: "auto" (1), "custom" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), RCWA|None|
|`mesh wavelength maximum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength minimum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength span`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `override bandwidth for mesh generation` = `1` first|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|All Solvers|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|All Solvers|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|All Solvers|None|
|`min mesh size`|number|-|All Solvers|None|
|`min sampling per cycle`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|None|
|`minimum frequency`|number|-|RCWA, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors: set `base on source setting` = `0` first|
|`minimum phi`|number|-|RCWA|None|
|`minimum theta`|number|-|RCWA|None|
|`minimum wavelength`|number|-|All Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Sources: set `frequency/time domain` = `"frequency"` and `modulated gaussian wave` = `1` (non-CW); Monitors: set `base on source setting` = `0` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`modes`|array|-|EME|None|
|`modulated gaussian wave`|number (0/1) or string|-|All Sources|None|
|`multi-frequency field`|number (0/1) or string|-|PlaneSource, 3D solver, PlaneSource, 2D or 2.5D solver, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`na`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`name`|string|-|All FD objects|None|
|`narrow bandwidth`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`norm length`|number|-|FDCharge|None|
|`not uniform scaling`|number (0/1) or string|-|Import|None|
|`number of cell groups`|number|-|EME|None|
|`number of mesh cells cells x`|number|-|All Solvers|Set `mesh type` != `"auto nonuniform"` and `mesh x definition type` = `"number of mesh cells"`; X must be active in 2D/EME|
|`number of mesh cells cells y`|number|-|All Solvers|Set `mesh type` != `"auto nonuniform"` and `mesh y definition type` = `"number of mesh cells"`; Y must be active in 2D/EME|
|`number of mesh cells cells z`|number|-|All Solvers|Set `mesh type` != `"auto nonuniform"` and `mesh z definition type` = `"number of mesh cells"`; Z must be active in 2D/EME|
|`number of modes`|number|-|EME|None|
|`number of periodic groups`|number|-|EME|None|
|`number of plane waves`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`number of samples`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`number of trial modes`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`numerical divergence`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`nyquist limit`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|Read-only (cannot be set)|
|`offset from center`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`opacity` (`alpha`)|number|-|All primitive Structures (except Photonic Crystal)|Set `override default transparency` = `1` first|
|`order 1`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `local polarization` = `1` first|
|`order 2`|number|-|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `local polarization` = `1` first|
|`orientation`|choice|`"s vs x,y" (1), "s vs x,z" (2), "s vs y,z" (3)`|Surface|None|
|`override bandwidth for mesh generation`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`override default transparency` (`override color opacity from material database`)|number|-|All primitive Structures (except Photonic Crystal)|None|
|`override materials frequency range`|number (0/1) or string|-|RCWA|Set `fit materials with multi-coefficient model` = `1` first|
|`override mesh order`|number (0/1) or string|-|All primitive Structures (except Photonic Crystal)|None|
|`override x-axis mesh`|number|-|Mesh|None|
|`override y-axis mesh`|number|-|Mesh|None|
|`override z-axis mesh`|number|-|Mesh|None|
|`parameters`|string list|-|Assembly Group|None|
|`per # of dt`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|Read-only (auto-determined by `min sampling per cycle`)|
|`per # of dx`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor|Monitor `spatial type` must span X (not Point / Linear Y / Linear Z / 2D X-normal)|
|`per # of dy`|number|-|Port Group, 3D or 2.5D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor|Monitor `spatial type` must span Y; Port Group requires 3D/2.5D solver|
|`per # of dz`|number|-|Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor|Monitor `spatial type` must span Z (not Point / Linear X / Linear Y / 2D Z-normal)|
|`per time steps`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`periods`|array|-|EME|None|
|`phase shift`|number|-|All Sources, ModePort, 3D solver, ModePort, 2D or 2.5D solver|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|DipoleSource, 3D solver, PlaneSource, 3D solver, TFSFSource, 3D solver, ModeSource, 3D solver, GaussianSource, 3D solver, ImportSource, 3D solver, ModePort, 3D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver|Available only in 3D solver (`dimension` = `"3d"`)|
|`phi points`|number|-|RCWA|None|
|`pml alpha`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first (and X active in 2D)|
|`pml cells x1` (`pml cells x min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml cells x2` (`pml cells x max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml cells y`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first (and Y active in 2D)|
|`pml cells y1` (`pml cells y min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml cells y2` (`pml cells y max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml cells z`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first (and Z active in 2D)|
|`pml cells z1` (`pml cells z min`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml cells z2` (`pml cells z max`)|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`pml kappa`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Solvers: set `pml profile type` = `"custom"` first; ModeSource/Ports/FDFPMonitor(mode expansion): set `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Solvers: set `pml profile type` = `"custom"` first; ModeSource/Ports/FDFPMonitor(mode expansion): set `advanced pml settings` = `1` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`pml sigma`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|Solvers: set `pml profile type` = `"custom"` first; ModeSource/Ports/FDFPMonitor(mode expansion): set `advanced pml settings` = `1` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|In FDTD, requires `dimension` != `"3d"` (2D or 2.5D)|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|PlaneSource, 3D solver, GaussianSource, 3D solver|3D solver only; set `global polarization` = `1` or `local polarization` = `1` first|
|`poles of bezier curve` (`poles`)|matrix|-|Sidewall Bezier|None|
|`polynomial`|number|-|Surface|None|
|`port location`|choice|`"left" (1), "right" (2)`|EMEPort|None|
|`propagation axis`|choice|`"x" (1), "y" (2), "z" (3)`|RCWA|None|
|`propagation direction`|choice|`"forward" (1), "backward" (2), "both" (3)`|RCWA|None|
|`propagation direction resolution`|number|-|EMEProfileMonitor|None|
|`pulse offset`|number|-|All Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|Set `frequency/time domain` = `"time"` and `modulated gaussian wave` = `1` (non-CW) first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|All Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|Set `frequency/time domain` = `"time"` and `modulated gaussian wave` = `1` (non-CW) first|
|`pulse width`|number|-|All Sources, Port Group, 3D or 2.5D solver, Port Group, 2D solver|Set `frequency/time domain` = `"time"` and `modulated gaussian wave` = `1` (non-CW) first|
|`px`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|None|
|`py`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|None|
|`pz`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor|None|
|`r`|number|-|2D Rectangle|None|
|`radius` (`outer radius (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Sphere, Arc Waveguide, Sidewall Arc, FDE|FDE: set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first; Structures: none|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Ellipse, Sector, Ellipse Ring, Sphere, Arc Waveguide|Set `make ellipse` = `1` first|
|`radius 3`|number|-|Sphere|Set `make ellipse` = `1` first|
|`radius of curvature`|number|-|Surface|Set `conic` = `1` first|
|`real-time display of slice fields`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`record data in pml`|number (0/1) or string|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, ModeMonitor|None|
|`record surface conductivity`|number (0/1) or string|-|IndexMonitor, IndexMonitor (EME), ModeMonitor|None|
|`ref concentration`|number|-|Diffusion Doping|None|
|`report field amplitudes`|number (0/1) or string|-|RCWA|None|
|`report grating characterization`|number (0/1) or string|-|RCWA|None|
|`report grating orders`|number (0/1) or string|-|RCWA|None|
|`report grating power`|number (0/1) or string|-|RCWA|None|
|`report index`|number (0/1) or string|-|RCWA|None|
|`report mode amplitudes`|read-only|-|RCWA|Currently read-only (temporarily disabled in source)|
|`report tangent vector field`|read-only|-|RCWA|Currently read-only (temporarily disabled in source)|
|`rotation offset`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`sample time`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `save thransient fields sample time` = `1` first|
|`sample time steps`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `save thransient fields sample time` = `1` first|
|`sample time steps match auto shutoff`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `save thransient fields sample time` = `1` first|
|`sample type`|choice|`"step" (1), "time" (2)`|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `save thransient fields sample time` = `1` first|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`sampling frequency`|read-only|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver|Read-only (cannot be set)|
|`sampling rate`|read-only|-|TimeMonitor|Read-only (cannot be set)|
|`save thransient fields sample time`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`scene view type`|read-only|-|All built-in Structures (except Photonic Crystal, Planar Solid, Import, Surface, General / BRep)|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|All primitive Structures (except Photonic Crystal), Structure Group|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|All primitive Structures (except Photonic Crystal), Structure Group|None|
|`selected mode indices`|array|-|ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort|None|
|`selectmode`|number or array|-|ModePort, 3D solver, ModePort, 2D or 2.5D solver|None|
|`set simulation bandwidth`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`set slab mode wavelength`|number (0/1) or string|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`set undefined terms to`|choice|`"zero" (1), "maximum" (2)`|Surface|None|
|`setup script` (`script`)|string|-|Structure Group, Analysis Group|None|
|`shutter toff`|number|-|FDCharge|Set `solver mode` = `"transient"` (not `"dc"`) first|
|`shutter ton`|number|-|FDCharge|Set `solver mode` = `"transient"` (not `"dc"`) first|
|`shutter tslew`|number|-|FDCharge|Set `solver mode` = `"transient"` (not `"dc"`) first|
|`shuttermode`|choice|`"on" (1), "step on" (2), "step off" (3), "pulse on" (4), "pulse off" (5)`|FDCharge|None|
|`sidewall angle` (`base angle`)|number|-|Sidewall Linear, Sidewall Arc, Sidewall Bezier|None|
|`simulation central wavelength`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `override bandwidth for mesh generation` = `1` first (checked in source)|
|`simulation region`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3), "3d" (4)`|RCWA|None|
|`simulation time`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`simulation wavelength maximum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength minimum`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength span`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|Set `set simulation bandwidth` = `1` first|
|`slab mode wavelength`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` and `set slab mode wavelength` = `1` first|
|`slab mode wavelength span`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"`, `broad bandwidth` = `1`, and `set slab mode wavelength` = `1` first|
|`slab x pos`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`slab y pos`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`slab z pos`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`snap pec to yee cell boundary`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`solver dimension`|choice|`0 (Point), 1 (LinearX), 2 (LinearY), 3 (LinearZ), 4 (2DXNormal), 5 (2DYNormal), 6 (2DZNormal), 7 (3D)`|FDCharge|None|
|`solver mode`|choice|`"steady state" / "dc" (0), "transient" (1)`|FDCharge|None|
|`solver spatial type`|choice|`FDTD/FDFD: "2d x/y/z normal" (1-3); FDE: "linear x/y/z:... prop" (1-6), "2d x/y/z normal" (7-9); EME: "2d xy/yz/zx plane: ... prop" (1-6), "3d: x/y/z prop" (7-9)`|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|In FDTD, requires `dimension` != `"3d"`|
|`source face`|choice|`"x upper" (0), "y upper" (1), "z upper" (2), "x lower" (3), "y lower" (4), "z lower" (5)`|Diffusion Doping|None|
|`span angle` (`theta span (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Arc Waveguide, Sidewall Arc|None|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, ModeMonitor|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor|None|
|`stability factor`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`start`|read-only|-|EME|Read-only (cannot be set)|
|`start angle` (`theta start (Ring)`)|number|-|Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Arc Waveguide, Sidewall Arc|None|
|`start cell group`|array|-|EME|None|
|`start time`|number|-|TimeMonitor|None|
|`start width`|number|-|Linear Waveguide, Linear Taper, Arc S-bend, Cosine S-bend, Sine S-bend|None|
|`stop`|read-only|-|EME|Read-only (cannot be set)|
|`stop time`|number|-|TimeMonitor|Set `stop time type` = `"set stop time"` first|
|`stop time type`|choice|`"end of simulation" (1), "set stop time" (2)`|TimeMonitor|None|
|`structure`|string|-|Mesh|Set `geometry type` = `"base on a structure"` first|
|`surface units`|choice|`"meter(m)" / "m" (1), "microns(um)" / "um" (2), "nanometers(nm)" / "nm" (3)`|Surface|None|
|`te`|number (0/1) or string|-|FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), EME|Available only in 2D / 2.5D solver (`dimension` = `"2d"` / `"2.5d"`, or 2D `solver spatial type` in EME)|
|`temperature`|number|-|FDCharge|None|
|`test position`|matrix|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`theta points`|number|-|RCWA|None|
|`theta spacing`|choice|`"linear" (1), "cosine" (2)`|RCWA|None|
|`third rotation` (`rotation 3`)|number|-|All primitive Structures (except Photonic Crystal), Structure Group|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|All primitive Structures (except Photonic Crystal), Structure Group|None|
|`threshold for pml mode removal`|number|-|FDE, EME, ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|ModeSource/Ports/FDFPMonitor(mode expansion): set `automatically remove pml modes` = `1` first|
|`timestep`|number|-|FDCharge|Set `solver mode` = `"transient"` (not `"dc"`) first|
|`tm`|number (0/1) or string|-|FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), EME|Available only in 2D / 2.5D solver (`dimension` = `"2d"` / `"2.5d"`, or 2D `solver spatial type` in EME)|
|`tolerance`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`tolerance 1`|number|-|EME|None|
|`tolerance 2`|number|-|EME|None|
|`tolerance 3`|number|-|EME|None|
|`top make ellipse`|number (0/1) or string|-|Cone|None|
|`top radius`|number|-|Cone|None|
|`top radius 2`|number|-|Cone|Set `top make ellipse` = `1` first|
|`top x span`|number|-|Pyramid|Available only when `scene view type` is XY or ZX|
|`top y span`|number|-|Pyramid|Available only when `scene view type` is XY or ZY|
|`top z span`|number|-|Pyramid|Available only when `scene view type` is ZY or ZX|
|`total mode`|number|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`total modes`|number|-|FDTD (2.5D), FDFD (2.5D)|Set `dimension` = `"2.5d"` first|
|`totaltime`|number|-|FDCharge|Set `solver mode` = `"transient"` (not `"dc"`) first|
|`transient voltage matrix`|matrix|-|All primitive Structures (except Photonic Crystal)|Requires **FDCharge** solver with `solver mode` = `"transient"`, `is electrical contact` = `1`, and `fixed type` = `1`|
|`type`|read-only|-|All FD objects|Read-only (cannot be set)|
|`u0`|number|-|Surface|None|
|`use complex field fdtd`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D)|None|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D), FDE, EME|None|
|`use li factorization`|number (0/1) or string|-|RCWA|Writable only in 2D RCWA (`simulation region` != 3D)|
|`use max refractive index`|number (0/1) or string|-|ModeSource, 3D solver, ModeSource, 2D or 2.5D solver, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, ModeMonitor|On FDFPMonitor, set `enable mode expansion` = `1` first|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|All Structures, All Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|None|
|`use scalar approximation`|number (0/1) or string|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`use tangent vector field`|read-only|-|RCWA|Currently read-only (temporarily disabled in source)|
|`use thin lens`|number (0/1) or string|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`use wavelength spacing`|number (0/1) or string|-|RCWA|None|
|`user's polarization`|number (0/1) or string|-|PlaneSource, 3D solver, GaussianSource, 3D solver|Available only in 3D solver|
|`using source angle`|number|-|FDTD (3D), FDTD (2D), FDTD (2.5D), FDFD (2D), FDFD (2.5D)|Set at least one boundary condition (`boundary conditions x/y/z min/max`) to `"Bloch"` first|
|`v0`|number|-|Surface|None|
|`vertices`|matrix|-|Polygon, Triangle, Planar Solid, 2D Polygon|None|
|`waist width`|number|-|GaussianSource, 3D solver, GaussianSource, 2D or 2.5D solver|None|
|`wavelength`|number|-|FDFD (2D), FDFD (2.5D), FDCharge|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors (except Port Group / RCWA): set `base on source setting` = `0` first|
|`wavelength spacing`|number|-|FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Monitors: set `base on source setting` = `0` first|
|`wavelength span`|number|-|All Sources, RCWA, Port Group, 3D or 2.5D solver, Port Group, 2D solver, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, IndexMonitor, ModeMonitor|Sources: set `frequency/time domain` = `"frequency"` and `modulated gaussian wave` = `1` (non-CW); Monitors: set `base on source setting` = `0` first|
|`width`|number|-|Circle Ring, Ellipse Ring, Arc Waveguide|None|
|`width 2`|number|-|Ellipse Ring, Arc Waveguide|Set `make nonuniform widths` = `1` first|
|`x grid custom`|array|-|RCWAFieldMonitor|Set `spatial type` spanning X and `x grid spacing` = `"custom"` first|
|`x grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|Set `spatial type` spanning X (Linear X / 2D Y-normal / 2D Z-normal / 3D) first|
|`x max`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`x min`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`x number points`|number|-|RCWAFieldMonitor|Set `spatial type` spanning X and `x grid spacing` = `"uniform"` first|
|`x pos` (`x`)|number|-|All Structures, All Solvers, All Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|None|
|`x scale`|number|-|Import|None|
|`x span`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`x1`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-X-normal plane)|
|`x2`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-X-normal plane)|
|`y grid custom`|array|-|RCWAFieldMonitor|Set `spatial type` spanning Y and `y grid spacing` = `"custom"` first|
|`y grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|Set `spatial type` spanning Y (Linear Y / 2D X-normal / 2D Z-normal / 3D) first|
|`y max`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`y min`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`y number points`|number|-|RCWAFieldMonitor|Set `spatial type` spanning Y and `y grid spacing` = `"uniform"` first|
|`y pos` (`y`)|number|-|All Structures, All Solvers, All Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|None|
|`y scale`|number|-|Import|None|
|`y span`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`y1`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-Y-normal plane)|
|`y2`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-Y-normal plane)|
|`z grid custom`|array|-|RCWAFieldMonitor|Set `spatial type` spanning Z and `z grid spacing` = `"custom"` first|
|`z grid spacing`|choice|`"uniform" (1), "custom" (2)`|RCWAFieldMonitor|Set `spatial type` spanning Z (Linear Z / 2D X-normal / 2D Y-normal / 3D) first|
|`z max`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`z min`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`z number points`|number|-|RCWAFieldMonitor|Set `spatial type` spanning Z and `z grid spacing` = `"uniform"` first|
|`z pos` (`z`)|number|-|All Structures, All Solvers, All Sources, Group, Structure Group, Assembly Group, Analysis Group, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|None|
|`z scale`|number|-|Import|None|
|`z span`|number|-|All Solvers, All Sources, Polygon, Triangle, Rectangle, Circle, Ellipse, Sector, Circle Ring, Ellipse Ring, Pyramid, Cone, Linear Waveguide, Arc Waveguide, Linear Taper, Sidewall Linear, Sidewall Arc, Sidewall Bezier, Arc S-bend, Cosine S-bend, Sine S-bend, Planar Solid, Equation, Import, Surface, 2D Rectangle, General / BRep, Mesh, ModePort, 3D solver, ModePort, 2D or 2.5D solver, EMEPort, Import Generation, FDFPMonitor, FDFPMonitor, mode expansion on, 3D solver, FDFPMonitor, mode expansion on, 2D or 2.5D solver, TimeMonitor, IndexMonitor, IndexMonitor (EME), EMEProfileMonitor, RCWAFieldMonitor, ModeMonitor, ChargeMonitor, Constant Doping, Diffusion Doping|Constrained by `scene view type`, solver `dimension`/`solver spatial type`, or monitor `spatial type`; read-only along EMEPort propagation axis|
|`z1`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-Z-normal plane)|
|`z2`|number|-|FDE|Set `calculate characteristic impedance` = `1` and `integration shape` = `"rectangular"` (non-Z-normal plane)|
|`zero plane`|choice|`"lower edge" (1), "upper edge" (2)`|Surface|None|
