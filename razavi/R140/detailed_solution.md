# Detailed solution - R140

**Approach:** The output of a cascode with a cascode load can swing from the sum of the two NMOS overdrives (above ground) to $V_{DD}$ minus the sum of the two PMOS overdrives, so the 1.9-V swing fixes the sum of the overdrives; equal $W/L$ and current fix their ratio through the mobility ratio. From the overdrives follow $W/L$, the bias voltages that put each device at the edge of saturation at the extremes of the swing, and the gain $g_{m1}R_{out}$.

### Step 1 — The swing budget

Use square-law DC bias and the tabulated $\lambda$ values to estimate small-signal $r_O$. The design below takes 1.9 V as the maximum saturation swing under optimal bias, equivalently the swing achieved by the smallest common $W/L$. If 1.9 V is a minimum requirement, larger devices and bias with additional headroom also work, so the dimensions and biases are underdetermined.

With $M_1$ (input), $M_2$ (NMOS cascode, gate $V_{b1}$), $M_3$ (PMOS cascode, gate $V_{b2}$) and $M_4$ (PMOS source, gate $V_{b3}$) all at 0.5 mA, optimal biasing puts:

- $M_1$ and $M_2$ at the edge of triode at the lowest output: $V_{out,min} = V_{ov1} + V_{ov2}$;
- $M_3$ and $M_4$ at the edge at the highest output: $V_{out,max} = V_{DD} - |V_{ov3}| - |V_{ov4}|$.

The thresholds do not enter, since saturation requires only $V_{DS} \ge V_{ov}$. With identical NMOS overdrives $V_{ov,n}$ and PMOS overdrives $|V_{ov,p}|$ (same $W/L$, same current, $\gamma = 0$):

$$\text{swing} = V_{DD} - 2V_{ov,n} - 2|V_{ov,p}| = 1.9\ \mathrm{V},$$

$$2(V_{ov,n} + |V_{ov,p}|) = 3 - 1.9 = 1.1\ \mathrm{V}\quad\Longrightarrow\quad V_{ov,n} + |V_{ov,p}| = 0.55\ \mathrm{V}.$$

### Step 2 — Ratio of the overdrives

Table 2.1 gives $t_{ox} = 9\times 10^{-9}\ \mathrm{m}$ and mobilities $\mu_n = 350\ \mathrm{cm^2/(V\cdot s)} = 0.035\ \mathrm{m^2/(V\cdot s)}$ and $\mu_p = 100\ \mathrm{cm^2/(V\cdot s)} = 0.010\ \mathrm{m^2/(V\cdot s)}$ (using $1\ \mathrm{cm^2} = 10^{-4}\ \mathrm{m^2}$). With $\varepsilon_0 = 8.854\times 10^{-12}\ \mathrm{F/m}$,

$$C_{ox} \simeq \frac{3.9\varepsilon_0}{t_{ox}} = \frac{3.9(8.854\times 10^{-12}\ \mathrm{F/m})}{9\times 10^{-9}\ \mathrm{m}} \approx 3.837\times 10^{-3}\ \mathrm{F/m^2}\ (3.837\ \mathrm{fF/\mu m^2}),$$

which yields $\mu_nC_{ox} \simeq 134.29\ \mu\mathrm{A/V^2}$ and $\mu_pC_{ox} \simeq 38.37\ \mu\mathrm{A/V^2}$, with a mobility ratio of $\mu_n/\mu_p = 350/100 = 3.5$.

With the same current and $W/L$,

$$I_D = \tfrac12\mu_nC_{ox}\frac WL V_{ov,n}^2 = \tfrac12\mu_pC_{ox}\frac WL |V_{ov,p}|^2\quad\Longrightarrow\quad \frac{|V_{ov,p}|}{V_{ov,n}} = \sqrt{\frac{\mu_nC_{ox}}{\mu_pC_{ox}}} = \sqrt{3.5}\approx1.871 .$$

### Step 3 — Overdrives and $W/L$

$$
\begin{aligned}
V_{ov,n}(1 + 1.871) &= 0.55\ \mathrm{V}\\
V_{ov,n} &= \frac{0.55}{2.871}\ \mathrm{V} = 0.1916\ \mathrm{V},\\
|V_{ov,p}| &= 0.55 - 0.1916 = 0.3584\ \mathrm{V},
\end{aligned}
$$

$$\frac WL = \frac{2I_D}{\mu_nC_{ox}V_{ov,n}^2} = \frac{1.0\ \mathrm{mA}}{(134.29\ \mu\mathrm{A/V^2})(0.1916\ \mathrm V)^2} \approx 203.$$

The PMOS overdrive and $\mu_pC_{ox}$ give the same $W/L$. At $L=0.5\ \mu\mathrm m$, all four widths are about $101\ \mu\mathrm m$.

### Step 4 — Bias voltages

With $\gamma = 0$, Table 2.1 gives $V_{TH,n} = 0.7\ \mathrm{V}$ and $|V_{TH,p}| = 0.8\ \mathrm{V}$.

$V_{b1}$ (gate of $M_2$). At the lowest output $M_1$ sits at its saturation edge, $V_X = V_{ov1} = V_{ov,n}$ ($X$ = drain of $M_1$):

$$V_{b1} = V_X + V_{GS2} = V_{ov,n} + (V_{TH,n} + V_{ov,n}) = 0.7 + 2(0.1916) = 1.083\ \mathrm{V}.$$

Keeping $M_2$ in saturation requires $V_{out} \ge V_{b1} - V_{TH,n} = 2V_{ov,n}$, so $M_2$ reaches its saturation boundary when $V_{out} = 2(0.1916) = 0.383\ \mathrm{V}$.

The auxiliary bias $V_{b3}$ (gate of $M_4$) shown in the figure follows from the source–gate voltage of $M_4$:

$$V_{b3} = V_{DD} - |V_{GS4}| = V_{DD} - (|V_{TH,p}| + |V_{ov,p}|) = 3 - (0.8 + 0.3584) = 1.842\ \mathrm{V}.$$

$V_{b2}$ (gate of $M_3$). At the highest output $M_4$ is at its saturation edge, so the node $Y$ between $M_4$ and $M_3$ is at $V_Y = V_{DD} - |V_{ov4}| = 3 - 0.3584 = 2.642\ \mathrm{V}$, and

$$V_{b2} = V_Y - |V_{GS3}| = V_{DD} - |V_{TH,p}| - 2|V_{ov,p}| = (3 - 0.3584) - (0.8 + 0.3584) = 1.483\ \mathrm{V}.$$

Keeping $M_3$ in saturation requires $V_{out} \le V_{b2} + |V_{TH,p}| = V_{DD} - 2|V_{ov,p}|$.

Check of the range:

$$
\begin{aligned}
V_{out,min} &= V_{b1} - V_{TH,n} = 2V_{ov,n} = 2(0.1916) = 0.383\ \mathrm{V},\\
V_{out,max} &= V_{b2} + |V_{TH,p}| = V_{DD} - 2|V_{ov,p}| = 3 - 2(0.3584) = 2.283\ \mathrm{V},\\
\text{swing} &= 2.283 - 0.383 = 1.900\ \mathrm{V}\ \checkmark
\end{aligned}
$$

For example, $W/L=300$ gives an optimal saturation swing of about 2.095 V in the same square-law model. Raising $V_{b1}$ by about 0.195 V increases the lower output limit by that amount and also gives a range of about 1.9 V.

### Step 5 — Small-signal parameters ($L = 0.5$ μm)

In Table 2.1, $\lambda_n = 0.1\ \mathrm{V^{-1}}$ and $\lambda_p = 0.2\ \mathrm{V^{-1}}$ correspond to the $L = 0.5\ \mu\mathrm{m}$ channel length, and $\gamma = 0$ gives $g_{mb2} = g_{mb3} = 0$.

$$g_{m,n} = \frac{2(0.5\ \mathrm{mA})}{0.1916\ \mathrm{V}} = 5.22\ \mathrm{mS},\qquad g_{m,p} = \frac{2(0.5\ \mathrm{mA})}{0.3584\ \mathrm{V}} = 2.79\ \mathrm{mS},$$

$$r_{O,n} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k\Omega},\qquad r_{O,p} = \frac{1}{(0.2\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 10\ \mathrm{k\Omega}.$$

### Step 6 — Output resistance and gain

Because $g_{mb2} = g_{mb3} = 0$, neither cascode output resistance includes a body-effect transconductance term:

$$R_{down} = r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2} \approx g_{m2}r_{O2}r_{O1} = (5.22\ \mathrm{mS})(20\ \mathrm{k\Omega})(20\ \mathrm{k\Omega}) = 2.09\ \mathrm{M\Omega},$$

$$R_{up} = r_{O3} + r_{O4} + g_{m3}r_{O3}r_{O4} \approx g_{m3}r_{O3}r_{O4} = (2.79\ \mathrm{mS})(10\ \mathrm{k\Omega})(10\ \mathrm{k\Omega}) = 279\ \mathrm{k\Omega},$$

$$R_{out} = R_{down}\parallel R_{up} \approx \frac{(2.09)(0.279)}{2.09 + 0.279}\ \mathrm{M\Omega} = 246\ \mathrm{k\Omega}.$$

The cascode delivers essentially all of $M_1$'s signal current to the output ($G_m \approx g_{m1}$), so

$$|A_v| \approx g_{m1}R_{out} = (5.22\ \mathrm{mS})(246\ \mathrm{k\Omega}) \approx 1.28\times10^3 .$$

For the exact short-circuit transconductance $G_m$, setting $v_{out} = 0$ (with $g_{mb2} = 0$) gives an input resistance of $1/(g_{m2} + r_{O2}^{-1})$ looking into the source of $M_2$, so $M_1$'s signal current $g_{m1}v_{in}$ divides at node $X$ between $r_{O1}$ and $1/(g_{m2} + r_{O2}^{-1})$:

$$G_m = g_{m1}\frac{r_{O1}}{r_{O1} + (g_{m2} + r_{O2}^{-1})^{-1}} = g_{m1}\frac{(g_{m2}r_{O2} + 1)r_{O1}}{r_{O1} + r_{O2} + g_{m2}r_{O1}r_{O2}} \approx 0.991\,g_{m1} \approx 5.171\ \mathrm{mS}.$$

Keeping the small terms ($R_{down} \approx 2.13$ MΩ, $R_{up} \approx 299$ kΩ, $R_{out} \approx 262.2$ kΩ) gives $|A_v| = G_m R_{out} \approx 1.36\times10^3$ ($A_v \approx -1.36\times10^3$). Either way,

$$A_v \approx -1.3\times10^3 .$$

The PMOS side (279 kΩ) limits $R_{out}$: its $r_O$ is half the NMOS value and its $g_m$ is lower because of its larger overdrive.

### Result

- $V_{ov,n} = 0.192$ V, $|V_{ov,p}| = 0.358$ V, so $W/L \approx 203$ for all four devices (e.g., $W \approx 101$ μm with $L = 0.5$ μm).
- $V_{b1}\approx1.08\ \mathrm V$ (gate of $M_2$) and $V_{b2}\approx1.48\ \mathrm V$ (gate of $M_3$). The output range is about 0.38–2.28 V.
- Voltage gain: $|A_v| \approx g_{m1}[(g_{m2}r_{O2}r_{O1})\parallel(g_{m3}r_{O3}r_{O4})] \approx 1.3\times10^3$ (inverting).
