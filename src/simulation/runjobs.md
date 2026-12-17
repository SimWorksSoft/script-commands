---
title: runjobs
description: Runs simulation files in the current job manager queue.
keywords: runjobs,Simulation,仿真
businessId: Script-Commands_runjobs
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runjobs

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`FDCharge`](https://simworks.net/en/solver/FDCharge)
**Description**
Runs simulation files in the current job manager queue.

**Syntax**
|Code|Function|
|:---|:---|
|`runjobs;`|Runs the jobs of the activated solver in current simulation project. If there is no activated solver, runs the jobs of FDTD solver.|
|`runjobs('solver_type');`|Runs simulation files of designated solver in the job manager queue.  |
|`runjobs('solver_type', parallel_set)`|Runs simulation files of designated solver in  the job manager queue . If *parallel_set* is 0, runs jobs in single process mode. If *parallel_set* is 1, runs jobs using  parallel settings specified in the job manager.|

**See also**
[`addjob`](addjob.md)
