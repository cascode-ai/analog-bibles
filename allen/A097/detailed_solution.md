# Detailed solution - A097

Assuming no external load current at $V_{REF}$ and a supply large enough to turn both enhancement-mode transistors on ($V_{DD} > V_{TN} + |V_{TP}|$), both diode-connected devices operate in saturation and carry the same drain current. Equate their square-law saturation currents, solve for $V_{REF}$ as a linear function of $V_{DD}$, differentiate with respect to $V_{DD}$, and form the normalized sensitivity.

### Step 1 — Operating region and equal currents

In [Fig. 1], M1 is an n-channel MOSFET with gate and drain tied to $V_{REF}$ and source and bulk tied to ground ($V_{BS1} = 0$), so $V_{GS1} = V_{DS1} = V_{REF}$. M2 is a p-channel MOSFET with gate and drain tied to $V_{REF}$ and source and bulk tied to $V_{DD}$ ($V_{SB2} = 0$), so $V_{SG2} = V_{SD2} = V_{DD} - V_{REF}$. Because each source is connected to its own bulk, neither device experiences body effect.

For enhancement-mode devices ($V_{TN} > 0$, $|V_{TP}| > 0$) to conduct simultaneously, we need $V_{GS1} > V_{TN}$ and $V_{SG2} > |V_{TP}|$, which requires $V_{DD} > V_{TN} + |V_{TP}|$. Whenever they conduct, the diode connections automatically guarantee saturation:

$$
V_{DS1} = V_{GS1} > V_{GS1} - V_{TN}, \qquad V_{SD2} = V_{SG2} > V_{SG2} - |V_{TP}|.
$$

With the square-law model and channel-length modulation ignored ($\lambda = 0$), the drain currents are

$$
I_{D1} = \frac{\beta_N}{2}\big(V_{GS1} - V_{TN}\big)^2 = \frac{\beta_N}{2}\big(V_{REF} - V_{TN}\big)^2, \qquad
I_{D2} = \frac{\beta_P}{2}\big(V_{SG2} - |V_{TP}|\big)^2 = \frac{\beta_P}{2}\big(V_{DD} - V_{REF} - |V_{TP}|\big)^2,
$$

where $\beta_N = K_N'(W/L)_1$ and $\beta_P = K_P'(W/L)_2$. With no load current drawn from the $V_{REF}$ node, $I_{D1} = I_{D2}$:

$$
\frac{\beta_N}{2}\big(V_{REF}-V_{TN}\big)^2=\frac{\beta_P}{2}\big(V_{DD}-V_{REF}-|V_{TP}|\big)^2 .
$$

### Step 2 — Solve for $V_{REF}$

Because both overdrives $V_{REF} - V_{TN}$ and $V_{DD} - V_{REF} - |V_{TP}|$ are positive when $V_{DD} > V_{TN} + |V_{TP}|$, taking the positive square root of both sides yields

$$
\sqrt{\beta_N}\big(V_{REF}-V_{TN}\big)=\sqrt{\beta_P}\big(V_{DD}-V_{REF}-|V_{TP}|\big).
$$

Collecting terms in $V_{REF}$ gives

$$
\big(\sqrt{\beta_N}+\sqrt{\beta_P}\big)V_{REF}=\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN},
$$

$$
V_{REF}=\frac{\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN}}{\sqrt{\beta_N}+\sqrt{\beta_P}} .
$$

As a consistency check, the resulting overdrives are

$$
V_{REF} - V_{TN} = \frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}}\big(V_{DD}-V_{TN}-|V_{TP}|\big), \qquad
V_{DD} - V_{REF} - |V_{TP}| = \frac{\sqrt{\beta_N}}{\sqrt{\beta_N}+\sqrt{\beta_P}}\big(V_{DD}-V_{TN}-|V_{TP}|\big),
$$

confirming that both are strictly positive if and only if $V_{DD} > V_{TN} + |V_{TP}|$.

### Step 3 — Sensitivity

$V_{REF}$ is linear in $V_{DD}$, with derivative

$$
\frac{\partial V_{REF}}{\partial V_{DD}}=\frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}} .
$$

Substituting $V_{REF}$ and $\partial V_{REF}/\partial V_{DD}$ into the definition of normalized sensitivity, the common denominator $\sqrt{\beta_N} + \sqrt{\beta_P}$ cancels:

$$
S_{V_{DD}}^{V_{REF}}=\frac{V_{DD}}{V_{REF}}\,\frac{\partial V_{REF}}{\partial V_{DD}}
=\frac{\sqrt{\beta_P}\,V_{DD}}{\sqrt{\beta_P}\,(V_{DD}-|V_{TP}|)+\sqrt{\beta_N}\,V_{TN}}
=\frac{V_{DD}}{V_{DD}-|V_{TP}|+\sqrt{\beta_N/\beta_P}\,V_{TN}} .
$$

### Step 4 — Matched devices and general unity condition

Write $V_{REF} = aV_{DD} + b$, where

$$
a = \frac{\sqrt{\beta_P}}{\sqrt{\beta_N}+\sqrt{\beta_P}} > 0, \qquad
b = \frac{\sqrt{\beta_N}\,V_{TN}-\sqrt{\beta_P}\,|V_{TP}|}{\sqrt{\beta_N}+\sqrt{\beta_P}}.
$$

The sensitivity of this affine function is

$$
S_{V_{DD}}^{V_{REF}} = \frac{aV_{DD}}{aV_{DD}+b} = \frac{1}{1 + \dfrac{\sqrt{\beta_N/\beta_P}\,V_{TN}-|V_{TP}|}{V_{DD}}},
$$

which equals $1$ if and only if $b = 0$, i.e., when $\sqrt{\beta_N}\,V_{TN} = \sqrt{\beta_P}\,|V_{TP}|$.

For the matched case $\beta_N = \beta_P = \beta$ and $V_{TN} = |V_{TP}| = V_T$, this condition holds immediately ($b = 0$, $a = 1/2$), giving

$$
V_{REF}=\frac{V_{DD}-|V_{TP}|+V_{TN}}{2}=\frac{V_{DD}}{2},\qquad
S_{V_{DD}}^{V_{REF}}=\frac{\sqrt{\beta}\,V_{DD}}{\sqrt{\beta}\,(V_{DD}-V_T)+\sqrt{\beta}\,V_T}=1 .
$$

The active divider then behaves like a resistive divider: a 10% change in $V_{DD}$ produces a 10% change in $V_{REF}$. Whenever $b \neq 0$ (i.e., $\sqrt{\beta_N}\,V_{TN} \neq \sqrt{\beta_P}\,|V_{TP}|$), $S_{V_{DD}}^{V_{REF}}$ differs from $1$ ($S < 1$ if $\sqrt{\beta_N}\,V_{TN} > \sqrt{\beta_P}\,|V_{TP}|$, and $S > 1$ if $\sqrt{\beta_N}\,V_{TN} < \sqrt{\beta_P}\,|V_{TP}|$), approaching $1$ in the high-supply limit $aV_{DD} \gg |b|$, i.e., $V_{DD} \gg \big|\sqrt{\beta_N/\beta_P}\,V_{TN} - |V_{TP}|\big|$.
