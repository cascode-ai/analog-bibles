# Detailed solution - G391

Because the load network is symmetric, write the small-signal current drawn from one output ($V_{o1}$) by KCL and evaluate it under purely differential ($v_{o2}=-v_{o1}$) and purely common-mode ($v_{o2}=v_{o1}$) excitation. In each case, the ratio $i_{l1}/(s\,v_{o1})$ is the half-circuit load capacitance (the same result holds at $V_{o2}$ by symmetry).

### Step 1 — Load current at $V_{o1}$

Applying KCL at $V_{o1}$, the 7-pF shunt capacitor draws a current $s(7\ \mathrm{pF})\,v_{o1}$, and the 6-pF bridging capacitor draws a current $s(6\ \mathrm{pF})(v_{o1}-v_{o2})$:

$$
i_{l1}=s\left[(7\ \mathrm{pF})\,v_{o1}+(6\ \mathrm{pF})(v_{o1}-v_{o2})\right].
$$

### Step 2 — Differential-mode load

With purely differential excitation ($v_{o2}=-v_{o1}$), the voltage across the bridging capacitor is $v_{o1}-v_{o2}=2v_{o1}$:

$$
i_{l1}=s\left[7\ \mathrm{pF}+2(6\ \mathrm{pF})\right]v_{o1}\quad\Longrightarrow\quad C_{Ld}=\frac{i_{l1}}{s\,v_{o1}}=19\ \mathrm{pF}.
$$

Equivalently, the 6-pF bridging capacitor can be split into two 12-pF capacitors in series ($12/2=6\ \mathrm{pF}$). Their midpoint lies on the axis of symmetry and is an ac ground for DM signals, placing a 12-pF capacitor from each output to ground in parallel with the 7-pF capacitor: $C_{Ld}=7+12=19\ \mathrm{pF}$.

### Step 3 — Common-mode load

With purely common-mode excitation ($v_{o2}=v_{o1}$), both ends of the bridging capacitor move together, so $v_{o1}-v_{o2}=0$ and it carries no current:

$$
i_{l1}=s(7\ \mathrm{pF})\,v_{o1}\quad\Longrightarrow\quad C_{Lc}=\frac{i_{l1}}{s\,v_{o1}}=7\ \mathrm{pF}.
$$

The bridging capacitor therefore loads only the differential path, which matters when the DM and CMFB loops are compensated separately.
