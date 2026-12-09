# Detailed solution - R191

### Input sweep and load model

Let $X$ and $Y$ be the left and right outputs, take $V_{out}=V_X-V_Y$ (reversing this definition mirrors the curve), and let $P$ be the common NMOS source. Adopt the complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$, which holds the input common mode at $V_{DD}/2$ and varies $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. Exchanging the inputs exchanges the outputs, giving odd symmetry about $V_{in1}=V_{DD}/2$. Use the square-law model neglecting channel-length modulation and body effect ($\lambda=\gamma=0$), and define $\beta_n=\mu_n C_{ox}(W/L)_{1,2}$, $\beta_p=\mu_p C_{ox}(W/L)_{3,4}$, $\beta_5=\mu_p C_{ox}(W/L)_{5,6}$, the tail current $I_{SS}$ of $M_7$, and the PMOS source saturation current $I_P$ of $M_5,M_6$. Consider the standard operating regime $I_P<I_{SS}/2$ (if $I_P\ge I_{SS}/2$, both diodes are already off at balance and $M_5,M_6$ enter triode near the center), and analyze the left half, where $I_{D1}\le I_{D2}$ while the input pair steers the tail current.

Define the diode cutoff $B_D=V_{DD}-|V_{THP}|$, the PMOS current-source saturation edge $B_P=V_{b1}+|V_{THP}|$, and its overdrive $u=V_{DD}-B_P>0$. At an output node of voltage $V$, the diode supplies $\tfrac12\beta_p\max(B_D-V,0)^2$. The other PMOS supplies $I_P=\beta_5u^2/2$ for $V\le B_P$ and $\beta_5[u(V_{DD}-V)-(V_{DD}-V)^2/2]$ in triode for $B_P<V\le V_{DD}$. The NMOS branch current equals the sum of these two currents.

### Steering and the central region

With $M_7$ saturated and both NMOS inputs conducting in saturation, their overdrives differ by $\Delta V$ and their squared overdrives sum to $2I_{SS}/\beta_n$. Using the difference of squares gives
$$
I_{D1}-I_{D2}=\frac{\beta_n}{2}\Delta V\sqrt{4I_{SS}/\beta_n-\Delta V^2},\qquad
I_{D1,2}=\frac{I_{SS}\pm(I_{D1}-I_{D2})}{2}.
$$
The weaker device turns off at $|\Delta V|=\sqrt{2I_{SS}/\beta_n}$, where its overdrive is zero. Assume $B_P\ge B_D$ so both PMOS sources are saturated whenever their diodes conduct. While both branches draw at least $I_P$, the diode currents are $I_{Di}-I_P$ and their squared-overdrive laws give
$$
V_{out}=\sqrt{\frac{2(I_{D2}-I_P)}{\beta_p}}-\sqrt{\frac{2(I_{D1}-I_P)}{\beta_p}}.
$$

At balance each NMOS carries $I_{SS}/2$ and each diode carries $I_{SS}/2-I_P$. For a differential perturbation $\delta v$, $P$ is at AC ground. The saturated PMOS source contributes zero incremental current and the diode presents $1/g_{m3}$.

<!-- diagram: diagram-01.cir -->

The left node has $g_{m1}\delta v/2+g_{m3}v_X=0$ and $v_Y=-v_X$. The differential-input gain is therefore $-g_{m1}/g_{m3}$, where $g_{m1}=\sqrt{\beta_n I_{SS}}$ and $g_{m3}=\sqrt{2\beta_p(I_{SS}/2-I_P)}$. The gain magnitude increases as the current diverted from the diode increases. The slope on the $V_{in1}$ axis is twice the differential-input gain.

### Cutoff, the ideal step, and full steering

At $I_{D1}=I_P$, the stronger side has $I_{D2}=I_{SS}-I_P$ and $V_Y=B_D-\sqrt{2(I_{SS}-2I_P)/\beta_p}$. As the diode current goes to zero the central branch reaches $V_X=B_D$. At this exact input, any $V_X$ in $[B_D,B_P]$ satisfies the ideal load law, if $M_1$ remains saturated. With $I_{D1}<I_P$, $M_3$ is off, $M_5$ is in triode, and inversion of its current law gives
$$V_X=B_P+\sqrt{u^2-2I_{D1}/\beta_5}.$$
This branch tends to $B_P$ at the boundary and reaches $V_{DD}$ at $I_{D1}=0$. The step is the voltage interval $B_P-B_D$, not the full distance to the supply. If $B_P<B_D$, the two PMOS devices conduct together over part of the triode range and the cutoff current is obtained by evaluating the triode current at $V=B_D$. The summed current law then gives a continuous transfer at diode cutoff.

After full steering, the strong side still carries $I_{SS}$ if the tail remains saturated. With its PMOS source also saturated, its diode carries $I_{SS}-I_P$, yielding the positive plateau $|V_{THP}|+\sqrt{2(I_{SS}-I_P)/\beta_p}$. Swapping the two input voltages gives the negative plateau.

### Feasible example with the shared bias

For an illustrative plot, take $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$ (so $V_{DD}/2=1.5\ \mathrm{V}$ and $B_D=2.2\ \mathrm{V}$), and $\lambda=\gamma=0$, with $I_{SS}=1.00\ \mathrm{mA}$, $I_P=0.40\ \mathrm{mA}$, $\beta_p=3.84\ \mathrm{mA/V^2}$, $\beta_n=400\ \mathrm{mA/V^2}$ and the shared $V_{b1}=1.43\ \mathrm{V}$. Set $\beta_5=2I_P/(0.77\ \mathrm{V})^2\approx1.3493\ \mathrm{mA/V^2}$ and $\mu_nC_{ox}(W/L)_7=2I_{SS}/(0.73\ \mathrm{V})^2\approx3.7530\ \mathrm{mA/V^2}$. Thus $B_P=2.23\ \mathrm{V}$ and the tail needs $V_P\ge0.73\ \mathrm{V}$. During steering the minimum $V_P$ occurs at balance and equals $1.5\ \mathrm{V}-V_{THN}-\sqrt{I_{SS}/\beta_n}=0.75\ \mathrm{V}$. Even the minimum output, $1.6410\ \mathrm{V}$, exceeds the maximum NMOS saturation boundary during steering, approximately $1.53536-0.7=0.83536\ \mathrm{V}$. On a plateau the conducting gate increases while its drain and current stay fixed. Its source voltage rises even after it enters triode, since the gate overdrive rises and the same current then requires less drain-source voltage. This preserves tail headroom.

The left full-steering edge is $V_{in1}=1.5\ \mathrm{V}-\tfrac12\sqrt{2I_{SS}/\beta_n}=1.464645\ \mathrm{V}$. The left diode cutoff is at
$$V_{in1}=\tfrac12\left[V_{DD}+\sqrt{2I_P/\beta_n}-\sqrt{2(I_{SS}-I_P)/\beta_n}\right]=1.494975\ \mathrm{V}.$$
There the step connects $+0.32275\ \mathrm{V}$ and $+0.35275\ \mathrm{V}$. At $V_{in1}=1.4975\ \mathrm{V}$ the steering equation gives $I_{D1}=0.45006\ \mathrm{mA}$ and the central formula gives $V_{out}=0.11798\ \mathrm{V}$. At $1.4800\ \mathrm{V}$ the one-diode-off formula gives $1.15161\ \mathrm{V}$. The plateaus are $\pm1.35902\ \mathrm{V}$ and meet the adjoining curves continuously with zero slope. The magnified panel shows the two ideal steps and the centre slope of approximately $-45.64\ \mathrm{V/V}$ on the plotted axis.

![Formula-based differential transfer with a centre zoom](/q/R191/solution-vout.svg)
