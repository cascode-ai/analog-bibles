# Detailed solution - R009

**Approach:** For a PMOS the higher-potential diffusion terminal is the source, so split the sweep at $V_X = 1.9$ V. In each range compute $|V_{TH}|$ with the body effect (the n-well is at $V_{DD} = 3$ V, above both channel terminals), decide whether $M_1$ is on and in which region, and evaluate the square-law current and $g_m$, working with positive quantities $V_{SG}$, $V_{SD}$, $V_{BS} \ge 0$ and $V_{ov} = V_{SG} - |V_{TH}|$. The square-law model below includes first-order channel-length modulation. $g_m$ is defined as $g_m=\partial |I_D|/\partial V_{SG}$ at fixed $V_{SD}$ and body bias.

### Step 1 — $V_X < 1.9$ V: off because of the body effect

The higher-potential 1.9-V terminal is the source, so $V_{SG}=0.9$ V and $V_{BS}=1.1$ V. The body-effect threshold is:

$$|V_{TH}|=|V_{TH0}|+\gamma\left(\sqrt{2|\phi_F|+V_{BS}}-\sqrt{2|\phi_F|}\right).$$

Substituting the given parameters gives $|V_{TH}|\approx0.994$ V, above $V_{SG}$. Thus $M_1$ is off, with $I_X=g_m=0$ in the square-law model.

Body effect raises the threshold magnitude by about 0.19 V. Without it, $|V_{TH}|=0.8$ V and the device would conduct in this interval; reverse bias between source and n-well is responsible for cutoff. A real device still has subthreshold leakage.

### Step 2 — $V_X > 1.9$ V: the $V_X$ terminal is the source; turn-on point

Now the $V_X$ terminal is the source and the 1.9-V terminal the drain:

$$
\begin{aligned}
V_{SG} &= V_X - 1,\\
V_{SD} &= V_X - 1.9,\\
V_{BS} &= 3 - V_X,\\
|V_{TH}| &= 0.8 + 0.4\left(\sqrt{3.8 - V_X} - 0.8944\right).
\end{aligned}
$$

As $V_X$ rises, $V_{SG}$ grows *and* $|V_{TH}|$ falls, so the device turns on at a single point where $V_{SG} = |V_{TH}|$:

$$V_X - 1 = 0.8 + 0.4\sqrt{3.8 - V_X} - 0.4\times0.8944 .$$

Substitute $w = \sqrt{3.8 - V_X}$, i.e. $V_X = 3.8 - w^2$:

$$
\begin{aligned}
3.8 - w^2 - 1 &= 0.8 + 0.4w - 0.3578\\
2.8 - w^2 &= 0.4422 + 0.4w\\
w^2 + 0.4w - 2.3578 &= 0 .
\end{aligned}
$$

Taking the positive root,

$$w = \frac{-0.4 + \sqrt{0.16 + 4\times2.3578}}{2} = \frac{-0.4 + \sqrt{9.5912}}{2} = \frac{-0.4 + 3.0969}{2} = 1.3485 ,$$

$$V_X = 3.8 - w^2 = 3.8 - 1.8184 = 1.98\ \mathrm{V}.$$

Check: $V_{SG} = 0.98$ V and $|V_{TH}| = 0.8 + 0.4(1.3485 - 0.8944) = 0.98$ V. ✓ So $M_1$ stays off up to $V_X \approx 1.98$ V and conducts above it.

### Step 3 — Saturation or triode above turn-on

Saturation requires $V_{SD} \ge V_{SG} - |V_{TH}|$:

$$
\begin{aligned}
V_X - 1.9 &\ge V_X - 1 - |V_{TH}|\\
|V_{TH}| &\ge 0.9\ \mathrm{V}.
\end{aligned}
$$

$V_X$ cancels: the gate is always 0.9 V below the drain. $|V_{TH}| = 0.9$ V where

$$
\begin{aligned}
0.4\left(\sqrt{3.8 - V_X} - 0.8944\right) &= 0.1\\
\sqrt{3.8 - V_X} &= 0.8944 + 0.25 = 1.1444\\
3.8 - V_X &= 1.3097\\
V_X &= 2.49\ \mathrm{V}.
\end{aligned}
$$

Hence:

- $1.98\ \mathrm{V} < V_X < 2.49$ V: saturation;
- $2.49\ \mathrm{V} < V_X \le 3$ V: triode ($|V_{TH}|$ has fallen below 0.9 V as the source approaches the well potential).

### Step 4 — Current across the saturation-to-triode boundary

After turn-on, current flows from $V_X$ through the PMOS toward the 1.9 V terminal, along the $I_X$ arrow. Let $u=V_{SG}-|V_{TH}|$, $d=V_{SD}$, and $\beta_p=\mu_p C_{ox}W/L$. The unmodulated current is $\beta_p u^2/2$ in saturation and $\beta_p(ud-d^2/2)$ in triode. The saturation branch uses the Table 2.1 correction $F=1+\lambda d$ with $\lambda=0.2\ \mathrm{V^{-1}}$.

The plotted first-order approximation uses the same factor in triode to match the branches. At $d=u$ both expressions give $\beta_p u^2F/2$. The unmodulated triode law can also be quoted as a separate approximation. Joining it abruptly to a modulated saturation formula would introduce a mismatch from the model splice.

### Step 5 — Gate derivative and plotted values

At fixed $V_{SD}$ and body bias, $F$ is constant with respect to $V_{SG}$. Differentiating gives $g_m/\beta_p=uF$ in saturation and $g_m/\beta_p=dF$ in the matched triode approximation. Both give $uF$ at the boundary. For example, at $V_X=2.3$ V, $|V_{TH}|=0.9321$ V, $u=0.3679$ V and $F=1.08$, so $I_X/\beta_p=0.07308\ \mathrm{V^2}$ and $g_m/\beta_p=0.3973$ V.

| $V_X$ (V) | Region | $I_X/\beta_p$ (V²) | $g_m/\beta_p$ (V) |
|---|---|---|---|
| 1.9816 | onset | 0 | 0 |
| 2.3 | saturation | 0.07308 | 0.3973 |
| 2.4903 | boundary | 0.1948 | 0.6600 |
| 3.0 | triode, matched approximation | 0.8723 | 1.342 |

At 3 V, $d=1.1$ V and $u=1.2$ V. The unmodulated triode comparison gives $I_X/\beta_p=0.715\ \mathrm{V^2}$ and $g_m/\beta_p=1.10$ V. The displayed curves rise from cutoff into saturation and then follow the triode expressions.

Without body effect and CLM, the 1.9 V terminal would act as source below 1.9 V. The reverse saturation current would be $-0.005\,\beta_p\,\mathrm{V^2}$ below 1.8 V. The device would traverse reverse triode from 1.8 to 1.9 V, cross zero at 1.9 V and then conduct in forward triode.

![Current and gate transconductance curves](/q/R009/solution-curves.svg)
