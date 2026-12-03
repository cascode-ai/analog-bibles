# Detailed solution - R209

**Approach:** Without symmetry the tail node P is not a virtual ground, so write the small-signal equations of the whole circuit: one current per branch, the node voltage $v_P$, the constraint from the ideal tail, and the transistor equations with body effect. Eliminating $v_P$ gives the branch current, and the two load resistors give the output.

### Step 1 — Unknowns and the tail constraint

Call the common node of $R_{S1}$, $R_{S2}$ and the tail P. The unknowns are $i_1$, $i_2$ (the small-signal drain currents flowing *down* through $M_1$, $M_2$), $v_P$, and the source voltages $v_{S1}$, $v_{S2}$; $V_{DD}$ is ac ground. With $\lambda = 0$ each transistor is $i_D = g_mv_{gs} + g_{mb}v_{bs}$, with $v_{bs} = -v_s$ since the bulks are grounded.

The tail is an ideal current source, so its small-signal current is zero and KCL at P gives

$$i_1 + i_2 = 0\quad\Longrightarrow\quad i_2 = -i_1 .$$

Unlike two separate common-source stages, $v_P$ is free to move, exactly as needed to keep the total current constant.

### Step 2 — Source voltages

$i_1$ flows from the source of $M_1$ through $R_{S1}$ into P, and $i_2$ through $R_{S2}$:

$$v_{S1} = v_P + i_1R_{S1}, \qquad v_{S2} = v_P + i_2R_{S2} = v_P - i_1R_{S2}.$$

### Step 3 — Transistor equations with body effect

For $M_1$, $v_{gs1} = v_{in1} - v_{S1}$ and $v_{bs1} = 0 - v_{S1}$, so

$$
\begin{aligned}
i_1 &= g_{m1}(v_{in1} - v_{S1}) + g_{mb1}(0 - v_{S1}) = g_{m1}v_{in1} - (g_{m1} + g_{mb1})v_{S1}\\
v_{S1} &= \frac{g_{m1}v_{in1} - i_1}{g_{m1} + g_{mb1}} .
\end{aligned}
$$

Likewise for $M_2$, using $i_2 = -i_1$:

$$v_{S2} = \frac{g_{m2}v_{in2} - i_2}{g_{m2} + g_{mb2}} = \frac{g_{m2}v_{in2} + i_1}{g_{m2} + g_{mb2}} .$$

The body effect enters as $g_m + g_{mb}$: a rising source also lowers $v_{bs}$, raising the threshold, so the source "fights back" more strongly than through $g_m$ alone.

### Step 4 — Eliminate $v_P$ and solve for $i_1$

Subtracting the two Step 2 equations removes $v_P$:

$$v_{S1} - v_{S2} = i_1(R_{S1} + R_{S2}).$$

With the Step 3 expressions on the left:

$$\frac{g_{m1}v_{in1} - i_1}{g_{m1} + g_{mb1}} - \frac{g_{m2}v_{in2} + i_1}{g_{m2} + g_{mb2}} = i_1(R_{S1} + R_{S2}),$$

$$\frac{g_{m1}}{g_{m1} + g_{mb1}}v_{in1} - \frac{g_{m2}}{g_{m2} + g_{mb2}}v_{in2} = i_1\left[R_{S1} + R_{S2} + \frac{1}{g_{m1} + g_{mb1}} + \frac{1}{g_{m2} + g_{mb2}}\right],$$

so

$$i_1 = \frac{\dfrac{g_{m1}}{g_{m1} + g_{mb1}}v_{in1} - \dfrac{g_{m2}}{g_{m2} + g_{mb2}}v_{in2}}{R_{S1} + R_{S2} + \dfrac{1}{g_{m1} + g_{mb1}} + \dfrac{1}{g_{m2} + g_{mb2}}} .$$

### Step 5 — Output voltage

Each drain current flows through its load resistor from $V_{DD}$, so

$$v_{D1} = -R_{D1}i_1, \qquad v_{D2} = -R_{D2}i_2 = +R_{D2}i_1 ,$$

$$v_{out} = v_{D1} - v_{D2} = -(R_{D1} + R_{D2})\,i_1,$$

$$V_{out} = -(R_{D1} + R_{D2})\,\frac{\dfrac{g_{m1}}{g_{m1} + g_{mb1}}V_{in1} - \dfrac{g_{m2}}{g_{m2} + g_{mb2}}V_{in2}}{R_{S1} + R_{S2} + \dfrac{1}{g_{m1} + g_{mb1}} + \dfrac{1}{g_{m2} + g_{mb2}}} .$$

Both load resistors appear because the *same* current $i_1$ leaves one side and enters the other.

### Step 6 — Separate differential and common-mode responses

Set $v_{in1}=v_{cm}+v_d/2$ and $v_{in2}=v_{cm}-v_d/2$ in the source and load equations of Step 5. Collect the coefficients of $v_d$ and $v_{cm}$ to get $v_{out}=A_{DM}v_d+A_{CM-DM}v_{cm}$.

$$G_k=g_{mk}+g_{mbk},\quad \alpha_k=\frac{g_{mk}}{G_k},\quad
D=R_{S1}+R_{S2}+\frac1{G_1}+\frac1{G_2}.$$

The whole-circuit equations give $Di_1=\alpha_1v_{in1}-\alpha_2v_{in2}$ and $v_{out}=-(R_{D1}+R_{D2})i_1$. For differential input at fixed common mode,

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{D}\frac{\alpha_1+\alpha_2}{2},\qquad
A_{CM-DM}=-\frac{R_{D1}+R_{D2}}{D}(\alpha_1-\alpha_2).$$

If $g_{mbk}/g_{mk}=\eta$ on both sides, the conversion term vanishes and

$$A_{DM}=-\frac{R_{D1}+R_{D2}}{(1+\eta)(R_{S1}+R_{S2})+1/g_{m1}+1/g_{m2}}.$$

With unequal $\alpha_k$, the mixed-input ratio $v_{out}/v_d$ also depends on $v_{cm}/v_d$. For example, take $g_{m1}=1$ mS, $g_{m2}=2$ mS, $R_{S1}=1$ kΩ, $R_{S2}=2$ kΩ, and $R_{D1}+R_{D2}=30$ kΩ. At equal ratios of 0.2 the denominator is $1.2(3\ \mathrm{k}\Omega)+1\ \mathrm{k}\Omega+0.5\ \mathrm{k}\Omega=5.1$ kΩ, so the differential gain is about −5.88 V/V.
