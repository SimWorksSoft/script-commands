---
title: clearjobs
description: Clears simulation files in the job manager.
keywords: clearjobs,Simulation,仿真
businessId: Script-Commands_clearjobs
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# clearjobs

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`FDCharge`](https://simworks.net/en/solver/FDCharge)
**Description**
Clears simulation files in the job manager.

**Syntax**
|Code|Function|
|:---|:---|
|`clearjobs;`|Clears all simulation files in the job manager.|
|`clearjobs('solver_type');`|Clears  simulation files of designated solver in the job manager.|

**Example**
Clears  simulation files of FDE solver in the job manager.

```msf
clearjobs('fde');
```

**See also**
[`addjob`](addjob.md)
