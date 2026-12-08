# Detailed solution - R129

**Approach:** Node $X$ is the source of the cascode device $M_2$, whose gate is fixed, so $V_X = V_b - V_{GS2}$ depends on the drain current. The maximum output swing with both devices saturated spans the currents from zero (output at $V_{DD}$) up to the current at which $M_1$ reaches the edge of triode. Evaluate $V_X$ at both ends, with the body effect of $M_2$, and take the difference.

### Step 1 — The relation between $V_X$ and the current

Use the DC hand approximation $\lambda=0$ throughout parts (a), (c) and (d). Part (a) gives $V_X=V_{ov1}+50$ mV at $I_D=0.5$ mA, hence $V_b=1.7048$ V after including the body effect of $M_2$. With $\beta_2 = \mu_nC_{ox}(W/L)_2 = (134\ \mu\mathrm{A/V^2})(20) = 2.68\ \mathrm{mA/V^2}$,

$$V_X = V_b - V_{GS2} = V_b - V_{TH2}(V_X) - \sqrt{\frac{2I_D}{\beta_2}},$$

where the threshold includes the body effect ($M_2$'s source at $V_X$, bulk at ground):

$$V_{TH2}(V_X) = 0.7 + 0.45\left(\sqrt{0.9 + V_X} - \sqrt{0.9}\right)\ \mathrm{V}.$$

So $V_X$ is *not* constant: a larger current needs a larger $V_{GS2}$, and since the gate cannot move, $X$ goes down.

### Step 2 — The current range of the maximum output swing

With $V_{out} = V_{DD} - I_DR_D$, each output voltage corresponds to a current:

- **Upper end::** $V_{out} \to V_{DD} = 3$ V, i.e. $I_D \to 0$; take the limit from positive current, where the devices satisfy the saturation inequalities as the overdrives tend to zero.
- **Lower end::** $M_1$ leaves saturation first, when $V_{DS1} = V_X$ falls to $V_{ov1}$. This happens at $I_D = 0.566$ mA, i.e. $V_{out} = 3 - 0.566 = 2.434$ V, while $M_2$ needs only $V_{out} \ge V_b - V_{TH2} \approx 0.94$ V.

**Derivation of the lower end:** At the edge $V_X = V_{ov1}$, and since $\beta_1 = 13.4\ \mathrm{mA/V^2} = 5\beta_2$, $V_{ov2} = \sqrt{\beta_1/\beta_2}\,V_{ov1} = \sqrt5\,V_X$. Step 1 becomes

$$(1 + \sqrt5)\,V_X + 0.7 + 0.45\left(\sqrt{0.9 + V_X} - 0.9487\right) = 1.705\ \mathrm{V}.$$

At $V_X = 0.2907$ V the left side is $0.9408 + 0.7 + 0.45(1.0912 - 0.9487) = 0.9408 + 0.7 + 0.0641 = 1.705$ V ✓, so $I_D = \tfrac12\beta_1V_X^2 = \tfrac12(13.4\ \mathrm{mA/V^2})(0.2907)^2 = 0.566$ mA.

### Step 3 — $V_X$ at the lower end of the swing ($V_{out} \approx 2.43$ V)

$$V_{X,min} = V_{ov1} = 0.291\ \mathrm{V}\qquad (I_D = 0.566\ \mathrm{mA},\ V_{GS2} = 0.764 + 0.650 = 1.414\ \mathrm{V}),$$

and indeed $V_b - V_{GS2} = 1.705 - 1.414 = 0.291$ V ✓.

### Step 4 — $V_X$ at the upper end of the swing ($V_{out} \to 3$ V)

At $I_D \to 0$, $V_{GS2} \to V_{TH2}$:

$$V_X + V_{TH2}(V_X) = V_b\quad\Longrightarrow\quad V_X + 0.7 + 0.45\left(\sqrt{0.9 + V_X} - 0.9487\right) = 1.7048\ \mathrm V.$$

With $u = \sqrt{0.9 + V_X}$ ($V_X = u^2 - 0.9$):

$$
\begin{aligned}
u^2 - 0.9 + 0.7 + 0.45u - 0.4269 &= 1.7048\\
u^2 + 0.45u - 2.3317 &= 0\\
u &= \frac{-0.45 + \sqrt{0.2025 + 9.3268}}{2} = \frac{-0.45 + 3.0870}{2} = 1.3185\\
V_X &= u^2 - 0.9 = 1.7384 - 0.9 = 0.8384\ \mathrm{V}.
\end{aligned}
$$

Check: $V_{TH2} = 0.7 + 0.45(1.3185 - 0.9487) = 0.7 + 0.1664 = 0.8664$ V, and $0.8384 + 0.8664 = 1.7048$ V ✓. The body effect raises the threshold to 0.87 V here, since $X$ is 0.84 V above the bulk (neglecting body effect at fixed $V_b = 1.705$ V would give $V_X = 1.005$ V; re-designing $V_b$ without body effect gives 0.29–0.93 V).

### Step 5 — The swing at node $X$

$$\Delta V_X = V_{X,max} - V_{X,min} = 0.8384 - 0.2907 \approx 0.55\ \mathrm{V}.$$

Points along the way (same equations):

| $I_D$ (mA) | $V_{out}$ (V) | $V_X$ (V) | $V_{TH2}$ (V) |
|---|---|---|---|
| 0 | 3.000 | 0.839 | 0.866 |
| 0.1 | 2.900 | 0.606 | 0.825 |
| 0.3 | 2.700 | 0.438 | 0.794 |
| 0.5 (bias) | 2.500 | 0.323 | 0.771 |
| 0.566 | 2.434 | 0.291 | 0.764 |

Relative to the bias point ($V_X = 0.323$ V), $X$ can fall by only 32 mV but rise by 0.52 V, mirroring the asymmetric output range (66 mV down, 0.5 V up).

Why the swing at $X$ is so large. The 0.57-V output range takes the current from 0.566 mA all the way to zero, and near zero current $V_{GS2}$ changes rapidly (the overdrive goes as $\sqrt{I_D}$), so $X$ moves almost as much as the output: about 0.55 V against 0.57 V. In small-signal terms $X$ moves by about $g_{m1}/(g_{m2} + g_{mb2}) \approx 1.9$ times $v_{in}$, against 3.6 times at the output, but over the full large-signal range the narrow cascode device's $V_{GS}$ change makes the two swings comparable: the cascode does *not* hold $X$ fixed.

### Retaining channel-length modulation throughout

Use the same saturation law $I_D=\tfrac12\beta V_{ov}^2(1+\lambda V_{DS})$ for the bias and both swing limits. At the 0.5-mA bias of part (a), replace $V_{ov1}$ by $V_X-0.05\ \mathrm V$ and use $V_{DS1}=V_X$, $V_{DS2}=2.5\ \mathrm V-V_X$. The two current equations give $V_X=0.3189$ V and $V_b=1.6423$ V.

At the lower output limit of part (c), use $V_{ov1}=V_X$ and $V_{out}=3\ \mathrm V-I_D R_D$ in
$$I_D=\tfrac12\beta_1 V_X^2(1+\lambda V_X),\qquad
V_b=V_X+V_{TH2}(V_X)+\sqrt{\frac{2I_D}{\beta_2[1+\lambda(V_{out}-V_X)]}}.$$
This gives $V_{X,\min}=0.2874$ V, $I_D=0.5693$ mA and $V_{out}=2.4307$ V. $M_2$ is still saturated since $V_{DS2}=2.1433$ V exceeds $V_{ov2}\approx0.591$ V. At the upper end, the square-root term vanishes as $I_D\to0^+$, so $V_{X,\max}+V_{TH2}(V_{X,\max})=1.6423\ \mathrm V$, giving $V_{X,\max}=0.7851$ V and a swing of $0.4977$ Vpp.

### Result (hand approximation)

As the output swings over its maximum range with both transistors saturated (from ≈ 2.43 V up to 3 V), node $X$ swings from

$$V_{X,min} \approx 0.29\ \mathrm{V}\ (\text{at } V_{out} \approx 2.43\ \mathrm{V},\ M_1 \text{ at the edge of triode})$$

to

$$V_{X,max} \approx 0.84\ \mathrm{V}\ (\text{at } V_{out} \to 3\ \mathrm{V},\ I_D \to 0),$$

a swing of ≈ 0.55 V, about as large as the output swing itself.
