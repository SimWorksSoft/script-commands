---
title: emesweep
description: Once the EME solver enters Analysis mode, this command is used to execute sweep tasks. The following three modes are available - - Propagation sweep - Sweeps...
keywords: emesweep,Simulation,仿真
businessId: Script-Commands_emesweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# emesweep

[`EME`](https://simworks.net/en/solver/EME)

**Description**

Once the EME solver enters Analysis mode, this command is used to execute sweep tasks. The following three modes are available:
- Propagation sweep : Sweeps across the length of a cell group span.
- Wavelength sweep : Performs a wavelength sweep.
- Mode convergence sweep : Sweeps the number of modes.
For specific parameter settings, please refer to the [EME analysis window](https://simworks.net/knowledge-base/eme-simulation-control-panel).

**Syntax**

| Code | Function |
| :--- | :--- |
| `emesweep;` , `emesweep("propagation sweep");` |  Run propagation sweep. |
|`emesweep("wavelength sweep");`| Run wavelength sweep. |
|`emesweep("mode convergence sweep");`| Run mode convergence sweep. |

**See also**
[`emepropagate`](emepropagate.md)
