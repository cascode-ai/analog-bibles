# Detailed solution - G077

The input offset is the differential gate voltage needed to bring the two output voltages to equality. Find the branch current at that balance point, then use the square law to find the gate voltage each device needs to carry that current.

### Step 1 — Balance condition and bias overdrive

In Fig. 1, the drains of $M_1$ and $M_2$ connect to $+V_{DD}$ through equal resistors $R_D$. For each branch, $V_{oi}=V_{DD}-I_{Di}R_D$ for $i=1,2$. Thus $V_{o1}=V_{o2}$ requires $I_{D1}=I_{D2}$. The two sources share the tail node. With $R_{\text{TAIL}}\to\infty$, the parallel resistor branch carries zero current and Kirchhoff's current law gives $I_{D1}+I_{D2}=I_{\text{TAIL}}$. The balanced current in each device is therefore $I_D=I_{\text{TAIL}}/2=25\ \mu\mathrm A$.

Use the saturation square law given in the problem,

$$
I_{Di}=\frac{k'_n}{2}a_i(V_{GSi}-V_t)^2,\qquad
a_i=\frac{W_i}{L_{\text{eff},i}}.
$$

This model uses the positive overdrive solution for a conducting NMOS in saturation, where $V_{DSi}\ge V_{GSi}-V_t$. For the nominal device,

$$
L_{\text{eff}}=L-2L_d-X_d
=1\ \mu\mathrm m-2(0.09\ \mu\mathrm m)-0
=0.82\ \mu\mathrm m,\qquad
a=\frac{W}{L_{\text{eff}}}=\frac{10\ \mu\mathrm m}{0.82\ \mu\mathrm m}\approx12.20.
$$

Solving the square law at the balanced branch current gives the nominal overdrive,

$$
V_{ov}=V_{GS}-V_t
=\sqrt{\frac{2I_D}{k'_n a}}
=\sqrt{\frac{2(25\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(12.20)}}
\approx0.1454\ \mathrm V.
$$

### Step 2 — Convert aspect-ratio mismatch to input offset

Because the two sources share a node, their source voltage cancels in the gate-voltage difference. The same threshold $V_t$ appears in both gate-source voltages and cancels when they are subtracted. At the equal branch currents found in Step 1, the positive square root gives

$$
V_{OS}=V_{i1}-V_{i2}=V_{GS1}-V_{GS2}
=\sqrt{\frac{2I_D}{k'_n a_1}}-\sqrt{\frac{2I_D}{k'_n a_2}}.
$$

Define $\delta=(a_1-a_2)/a$ as the signed fractional difference between the two effective aspect ratios, relative to the nominal ratio $a$. To evaluate the first-order effect around the nominal device, write $a_1=a(1+\delta/2)$ and $a_2=a(1-\delta/2)$. Factoring out the nominal overdrive from Step 1 gives

$$
V_{OS}=V_{ov}\left[(1+\delta/2)^{-1/2}-(1-\delta/2)^{-1/2}\right].
$$

Use $(1+x)^{-1/2}\approx1-x/2$ for $|x|\ll1$. Here $|x|=|\delta|/2=0.01$ in the worst case, so

$$
V_{OS}\approx V_{ov}\left[\left(1-\frac{\delta}{4}\right)-\left(1+\frac{\delta}{4}\right)\right]
=-\frac{V_{ov}}{2}\delta.
$$

The factor of $1/2$ comes from the inverse square root. At fixed current, a small fractional increase in aspect ratio requires a fractional decrease in overdrive of half that size.

### Step 3 — Worst-case offset

Substitute $|\delta|=0.02$ and the nominal overdrive from Step 1 into the first-order result,

$$
|V_{OS}|\approx\frac{V_{ov}}{2}|\delta|
=\frac{0.1454\ \mathrm V}{2}(0.02)\approx1.45\ \mathrm{mV}.
$$

If $M_1$ has the larger effective aspect ratio, it needs the smaller $V_{GS}$, so $V_{i1}-V_{i2}$ is negative at balance. Interchanging the two devices reverses the sign. For a given fractional mismatch, the offset magnitude scales with the nominal overdrive.
