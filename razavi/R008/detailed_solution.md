# Detailed solution - R008

**Approach:** Take the lower-potential diffusion terminal of $M_1$ as the source, then check whether $V_{GS}$ exceeds the threshold, including the body effect from the grounded bulk. $M_1$ turns out to conduct only over a small range of $V_X$ near zero, where it is saturated; everywhere else it is off.

### Step 1 — Source terminal and threshold

With the bulk grounded,

$$V_{TH} = V_{TH0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right) = 0.7 + 0.45\left(\sqrt{0.9 + V_{SB}} - 0.9487\right)\ \mathrm{V}.$$

The gate (1 V) is below the 1.9-V terminal, so $V_{GS}$ can be positive only if the $V_X$ terminal is the source *and* sits well below 1 V.

For $V_X > 1.9$ V the lower-potential terminal, at 1.9 V, is the source:

$$V_{GS} = 1\ \mathrm{V} - 1.9\ \mathrm{V} = -0.9\ \mathrm{V} < V_{TH},$$

so $M_1$ is off: $I_X = 0$ and $g_m = 0$.

### Step 2 — $V_X < 1.9$ V: where $M_1$ turns off

The $V_X$ terminal is now the source:

$$
\begin{aligned}
V_{GS} &= 1 - V_X,\\
V_{DS} &= 1.9 - V_X,\\
V_{SB} &= V_X - 0 = V_X .
\end{aligned}
$$

$M_1$ conducts only if

$$1 - V_X > 0.7 + 0.45\left(\sqrt{0.9 + V_X} - 0.9487\right).$$

Raising $V_X$ both lowers $V_{GS}$ and raises $V_{TH}$, so there is a single turn-off point. Set the two sides equal and substitute $u = \sqrt{0.9 + V_X}$, so that $V_X = u^2 - 0.9$:

$$
\begin{aligned}
1 - (u^2 - 0.9) &= 0.7 + 0.45u - 0.45\times0.9487\\
1.9 - u^2 &= 0.2731 + 0.45u\\
u^2 + 0.45u - 1.6269 &= 0 .
\end{aligned}
$$

Taking the positive root,

$$u = \frac{-0.45 + \sqrt{0.45^2 + 4\times1.6269}}{2} = \frac{-0.45 + \sqrt{6.7101}}{2} = \frac{-0.45 + 2.5904}{2} = 1.0702 ,$$

$$V_X = u^2 - 0.9 = 1.1453 - 0.9 = 0.245\ \mathrm{V}.$$

Check: at $V_X = 0.245$ V, $V_{TH} = 0.7 + 0.45(1.0702 - 0.9487) = 0.755$ V and $V_{GS} = 1 - 0.245 = 0.755$ V. ✓

So $M_1$ conducts only for $0 \le V_X < 0.245$ V, and is off ($I_X = 0$, $g_m = 0$) for $0.245\ \mathrm{V} < V_X < 1.9$ V. Without the body effect ($V_{TH} = 0.7$ V fixed) the limit would be $1 - V_X = 0.7$, i.e. $V_X = 0.3$ V; the body effect pulls it in by about 55 mV.

### Step 3 — Region of operation while conducting

The largest overdrive is $V_{ov} = 1 - 0 - 0.7 = 0.3$ V (at $V_X = 0$) and the smallest $V_{DS}$ is $1.9 - 0.245 = 1.655$ V (at $V_X = 0.245$ V). Since $1.655\ \mathrm{V} \gg 0.3\ \mathrm{V}$, $M_1$ is saturated whenever it conducts.

### Step 4 — Current and gate transconductance

During conduction $V_{DS}=1.9-V_X$ V. At fixed $V_{DS}$ and body bias, the saturation model and its gate derivative are
$$I_D/\beta=\tfrac12V_{ov}^2(1+\lambda V_{DS}),\qquad
g_m/\beta=V_{ov}(1+\lambda V_{DS}),\qquad \beta=\mu_n C_{ox}W/L.$$
The current flows from the 1.9 V drain to the $V_X$ source, opposite to the arrow, so $I_X=-I_D$. At $V_X=0$, $V_{ov}=0.3$ V and $F=1+\lambda V_{DS}=1.19$. At $V_X=0.1$ V, $V_{ov}\approx0.1769$ V and $F=1.18$. These give the first two rows below.

| $V_X$ (V) | $I_X/\beta$ (V²) | $g_m/\beta$ (V) |
|---|---|---|
| 0 | −0.05355 | 0.3570 |
| 0.1 | −0.01846 | 0.2088 |
| 0.245319 | 0 | 0 |

Both $V_{ov}$ and $F$ decline up to cutoff. Thus the signed current rises toward zero with zero slope at cutoff, and the positive gate transconductance falls to zero. The CLM factor affects the magnitudes and leaves the cutoff determined by $V_{ov}=0$.

![Current and gate transconductance curves](/q/R008/solution-curves.svg)
