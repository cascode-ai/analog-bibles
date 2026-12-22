# Detailed solution - R366

**Approach.** Recover the $g_{m2}$ forced by the noise specification and obtain $M_2$'s overdrive voltage from $I_{D2} = 0.05\ \mathrm{mA}$. Placing $M_2$ at the edge of saturation fixes the input node voltage; adding $V_{GS1}$ (including $M_1$'s body effect) gives the minimum $V_b$. The allowable output swing is bounded below by $M_1$'s saturation condition and above by $V_{DD}$.

### Step 1 — The transconductance forced by the noise specification

Call the input node (source of $M_1$, drain of $M_2$) X. With the input open, KCL at X forces $M_1$'s channel current to equal $M_2$'s noise current $I_{n2}$: $M_1$'s own channel noise cancels, and $I_{n2}$ flows through $M_1$ into $R_D$ like an input current. Because $C_0$ shunts $M_0$'s noise to ground and the common-gate stage has current gain 1 (transimpedance $R_D$),

$$\overline{I_{n,in}^2} = \frac{4kT}{R_D} + 4kT\gamma g_{m2}.$$

Setting $M_2$'s rms contribution to $1/5$ of $R_D$'s:

$$
\begin{aligned}
\sqrt{4kT\gamma g_{m2}} &= \frac{1}{5}\sqrt{\frac{4kT}{R_D}}\\
4kT\gamma g_{m2} &= \frac{1}{25}\cdot\frac{4kT}{R_D}\\
g_{m2} &= \frac{1}{25\gamma R_D} = \frac{1}{25\times\tfrac{2}{3}\times 1000\ \Omega} = 60\ \mu\mathrm{S}.
\end{aligned}
$$

From the square-law relation $g_m^2 = 2\mu_nC_{ox}(W/L)I_D$ at $I_{D2} = 0.05\ \mathrm{mA}$:

$$\left(\frac{W}{L}\right)_2 = \frac{g_{m2}^2}{2\mu_nC_{ox}I_{D2}} = \frac{(60\ \mu\mathrm{S})^2}{2\,(134\ \mu\mathrm{A/V^2})(0.05\ \mathrm{mA})} = \frac{3.6\times 10^{-9}}{1.34\times 10^{-8}} = 0.269.$$

### Step 2 — Overdrive of $M_2$ and the voltage of node X

With $g_{m2} = 2I_{D2}/V_{ov2}$:

$$V_{ov2} = \frac{2I_{D2}}{g_{m2}} = \frac{2\times 0.05\ \mathrm{mA}}{60\ \mu\mathrm{S}} = \frac{1\times 10^{-4}\ \mathrm{A}}{60\times 10^{-6}\ \mathrm{A/V}} = \frac{5}{3}\ \mathrm{V} \approx 1.67\ \mathrm{V}.$$

(Check: $\tfrac{1}{2}(134\ \mu\mathrm{A/V^2})(0.2687)(1.667\ \mathrm{V})^2 = 0.050\ \mathrm{mA}$; also $V_{GS2} = V_{TH0} + V_{ov2} = 0.7 + 1.667 = 2.37\ \mathrm{V} < V_{DD} = 3\ \mathrm{V}$, so the $M_0$–$M_2$ mirror bias fits comfortably within the 3-V supply.)

$M_2$'s source is grounded and its drain is X, so **at the edge of the triode region**

$$V_X = V_{DS2} = V_{ov2} = \frac{5}{3}\ \mathrm{V} \approx 1.67\ \mathrm{V}.$$

$M_2$'s source and bulk are both at ground, so it has no body effect.

### Step 3 — Gate–source voltage of $M_1$

With $(W/L)_1 = 50/0.5 = 100$ and $I_{D1} = 0.05\ \mathrm{mA}$:

$$V_{ov1} = \sqrt{\frac{2I_{D1}}{\mu_nC_{ox}(W/L)_1}} = \sqrt{\frac{2\times 0.05\times 10^{-3}\ \mathrm{A}}{(134\times 10^{-6}\ \mathrm{A/V^2})(100)}} = \sqrt{0.007463\ \mathrm{V^2}} = 0.0864\ \mathrm{V}.$$

The source of $M_1$ is at $V_X$ and its bulk is at ground, so $V_{SB1} = V_X = 5/3\ \mathrm{V} \approx 1.667\ \mathrm{V}$ and

$$V_{TH1} = V_{TH0} + \gamma_{body}\left(\sqrt{2|\phi_F| + V_{SB1}} - \sqrt{2|\phi_F|}\right).$$

Using the unrounded $V_{SB1} = 5/3\ \mathrm{V}$:

$$
\begin{aligned}
\sqrt{2|\phi_F| + V_{SB1}} &= \sqrt{0.9 + \frac{5}{3}}\ \mathrm{V^{1/2}} = \sqrt{2.567}\ \mathrm{V^{1/2}} = 1.602\ \mathrm{V^{1/2}},\\
\sqrt{2|\phi_F|} &= \sqrt{0.9}\ \mathrm{V^{1/2}} = 0.949\ \mathrm{V^{1/2}},\\
V_{TH1} &= 0.7 + 0.45\,(1.6021 - 0.9487) = 0.7 + 0.45\times 0.6534 = 0.7 + 0.294 = 0.994\ \mathrm{V}.
\end{aligned}
$$

So

$$V_{GS1} = V_{TH1} + V_{ov1} = 0.994 + 0.0864 = 1.080\ \mathrm{V} \approx 1.08\ \mathrm{V}$$

(or $0.7 + 0.0864 = 0.786\ \mathrm{V}$ if body effect were ignored).

### Step 4 — Minimum $V_b$

With X at its lowest allowed voltage $V_{ov2}$, $V_b$ is at its minimum:

$$V_{b,\min} = V_X + V_{GS1} = V_{ov2} + V_{TH1} + V_{ov1}.$$

$$
\begin{aligned}
\text{with body effect:} \quad V_{b,\min} &= 1.667 + 0.994 + 0.0864 = 2.747\ \mathrm{V} \approx 2.75\ \mathrm{V},\\
\text{without body effect:} \quad V_{b,\min} &= 1.667 + 0.70 + 0.0864 = 2.453\ \mathrm{V} \approx 2.45\ \mathrm{V}.
\end{aligned}
$$

Both values stay below $V_{DD} = 3\ \mathrm{V}$ (leaving $0.25\ \mathrm{V}$ of margin below $V_{DD}$ with body effect included), so $V_b$ can be generated on-chip from the 3-V supply.

### Step 5 — Maximum allowable output swing

**Lower limit.** $M_1$ stays saturated for $V_{out} - V_X \ge V_{ov1}$, equivalently $V_{out} \ge V_b - V_{TH1}$:

$$V_{out,\min} = V_{b,\min} - V_{TH1} = V_X + V_{ov1} = V_{ov2} + V_{ov1} = 1.667 + 0.0864 = 1.753\ \mathrm{V} \approx 1.75\ \mathrm{V}.$$

Notice that $V_{TH1}$ cancels in $V_{b,\min} - V_{TH1}$, so $M_1$'s body effect raises $V_{b,\min}$ (from $2.45\ \mathrm{V}$ to $2.75\ \mathrm{V}$) without affecting $V_{out,\min}$ or the output swing.

**Upper limit.** With resistive load $R_D$ tied to $V_{DD}$, the output cannot rise above $V_{out,\max} = V_{DD} = 3\ \mathrm{V}$.

**Maximum allowable output swing:**

$$V_{out,\max} - V_{out,\min} = V_{DD} - V_{ov1} - V_{ov2} = 3 - 0.0864 - 1.667 = 1.247\ \mathrm{V} \approx 1.25\ \mathrm{V}.$$

**Quiescent check.** The DC output voltage is $V_{out,Q} = V_{DD} - I_{D1}R_D = 3 - (0.05\ \mathrm{mA})(1\ \mathrm{k}\Omega) = 2.95\ \mathrm{V}$, which lies well inside $[1.75\ \mathrm{V},\ 3\ \mathrm{V}]$ ($V_{DS1,Q} = 2.95 - 1.667 = 1.283\ \mathrm{V} \gg V_{ov1} = 0.0864\ \mathrm{V}$), confirming that both $M_1$ and $M_2$ operate in saturation at DC.

### Step 6 — Noise–headroom check

A positive output swing requires $V_{ov2} < V_{DD} - V_{ov1}$, i.e.,

$$g_{m2} = \frac{2I_D}{V_{ov2}} > \frac{2I_D}{V_{DD} - V_{ov1}} = \frac{0.1\ \mathrm{mA}}{3 - 0.0864\ \mathrm{V}} = 34.3\ \mu\mathrm{S}.$$

The noise-forced value $g_{m2} = 60\ \mu\mathrm{S}$ comfortably satisfies $g_{m2} > 34.3\ \mu\mathrm{S}$, leaving $1.25\ \mathrm{V}$ of output swing. Even at $I_D = 0.05\ \mathrm{mA}$, suppressing $M_2$'s thermal noise to one-fifth of $R_D$'s still spends $V_{ov2} \approx 1.67\ \mathrm{V}$ (over half of the 3-V supply) on $M_2$'s overdrive, illustrating the direct trade-off between current-source noise and voltage headroom.

### Result

With $g_{m2} = 1/(25\gamma R_D) = 60\ \mu\mathrm{S}$, $(W/L)_2 \approx 0.269$, $V_{ov2} = 2I_D/g_{m2} \approx 1.67\ \mathrm{V}$, and $V_{ov1} \approx 0.0864\ \mathrm{V}$:

$$V_{b,\min} = V_{ov2} + V_{TH1} + V_{ov1} \approx 1.67 + 0.994 + 0.086 \approx 2.75\ \mathrm{V}$$

(or $\approx 2.45\ \mathrm{V}$ if $M_1$'s body effect is neglected).

The output must stay in the range $V_{out,\min} = V_{ov2} + V_{ov1} \approx 1.75\ \mathrm{V}$ to $V_{out,\max} = V_{DD} = 3\ \mathrm{V}$, giving a **maximum allowable output voltage swing** of

$$V_{out,\max} - V_{out,\min} = V_{DD} - V_{ov1} - V_{ov2} \approx 1.25\ \mathrm{V}.$$

**Common mistake.** Assuming a "typical" small overdrive (say $0.2\text{--}0.3\ \mathrm{V}$) for $M_2$, or applying the $1/5$ factor to noise *power* instead of rms ($g_{m2} = 300\ \mu\mathrm{S}$, $V_{ov2} \approx 0.333\ \mathrm{V}$, swing $\approx 2.58\ \mathrm{V}$). With $g_{m2} = 60\ \mu\mathrm{S}$ and $I_{D2} = 0.05\ \mathrm{mA}$ both fixed, $V_{ov2} = 2I_D/g_{m2} \approx 1.67\ \mathrm{V}$ is fixed too.

**Common mistake.** Computing the swing as $V_{DD} - V_{ov1} \approx 2.91\ \mathrm{V}$, ignoring $M_2$. The source of $M_1$ cannot fall below $V_{ov2} \approx 1.67\ \mathrm{V}$ without pushing $M_2$ into triode, so $V_{ov2}$ adds directly to the minimum output voltage.

**Common mistake.** Omitting the $-\sqrt{2|\phi_F|}$ term in the body-effect equation, which gives $V_{TH1} \approx 1.42\ \mathrm{V}$ and $V_{b,\min} \approx 3.17\ \mathrm{V}$ (falsely exceeding $V_{DD} = 3\ \mathrm{V}$).
