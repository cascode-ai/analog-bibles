# Detailed solution - A264

Equal source–gate voltages on two saturated p-channel devices of the same process are equivalent to equal overdrives and equal current per unit aspect ratio. Express the dc currents of M4 and M6 in terms of the tail current $I_5$ using first-stage symmetry and the M5–M7 current mirror, then substitute back to obtain the required aspect-ratio condition.

### Step 1 — Necessary and sufficient condition for $V_{SG4}=V_{SG6}$

In saturation, neglecting channel-length modulation and the body effect (M4 and M6 also share the same source rail $V_{DD}$), a p-channel transistor with transconductance parameter $K'_P$, threshold voltage $V_{TP}$, and aspect ratio $S = W/L$ obeys

$$
I=\frac{K'_P}{2}S\,(V_{SG}-|V_{TP}|)^2 \quad\Rightarrow\quad V_{SG}=|V_{TP}|+\sqrt{\frac{2I}{K'_P S}}.
$$

With matched $K'_P > 0$ and $|V_{TP}|$ (and $V_{SG} > |V_{TP}|$ in saturation), $V_{SG}$ is uniquely and monotonically determined by $I/S$. Therefore $V_{SG4} = V_{SG6}$ holds if and only if both devices carry equal current per unit aspect ratio:

$$
\frac{I_6}{S_6}=\frac{I_4}{S_4}\quad\Longleftrightarrow\quad\frac{S_6}{S_4}=\frac{I_6}{I_4}.
$$

### Step 2 — Quiescent current in M4

For a balanced first stage—matched input pair ($S_1 = S_2$) and matched active-load mirror ($S_3 = S_4$) at zero differential input ($v_{\mathrm{in}} = 0$)—KCL at the common-source tail node gives $I_1 + I_2 = I_5$, and symmetry splits the tail current equally: $I_1 = I_2 = I_5/2$. At dc, no current enters the gate of M6 and capacitor $C_c$ acts as an open circuit, so KCL at the first-stage output node (drains of M2 and M4) gives

$$
I_4=I_2=\frac{I_5}{2}.
$$

(Equivalently, since $V_{SG3} = V_{SG4}$ with $S_3 = S_4$ and channel-length modulation neglected, the M3–M4 mirror enforces $I_3 = I_4$; together with $I_3 = I_1$, $I_4 = I_2$, and $I_1 + I_2 = I_5$, this directly gives $I_4 = I_5/2$.)

### Step 3 — Quiescent current in M6

At dc, both $C_c$ and $C_L$ are open circuits (with no dc load at $v_{\mathrm{out}}$), so M6 and M7 are in series and carry the same current: $I_6 = I_7$.

For saturated n-channel devices (neglecting channel-length modulation and the body effect, with matched $K'_N$ and $V_{TN}$),

$$
I=\frac{K'_N}{2}S\,(V_{GS}-V_{TN})^2.
$$

Because M5 and M7 share the same gate–source voltage ($V_{GS5} = V_{GS7} = V_{\mathrm{BIAS}}$), their currents scale directly with their aspect ratios:

$$
\frac{I_7}{I_5}=\frac{S_7}{S_5}\quad\Rightarrow\quad I_6=I_7=\frac{S_7}{S_5}I_5 .
$$

### Step 4 — Aspect-ratio relationship and physical meaning

Substituting Steps 2 and 3 into the equivalence from Step 1 shows that

$$
\frac{S_6}{S_4}=\frac{I_6}{I_4}=\frac{(S_7/S_5)I_5}{I_5/2}=2\frac{S_7}{S_5}
$$

is the exact condition guaranteeing $V_{SG4} = V_{SG6}$.

The factor 2 comes from M4 carrying only half of the tail current $I_5$. Because M3, M4, and M6 all have their sources tied to $V_{DD}$, matching $V_{SG4} = V_{SG6}$ places the first-stage output (gate of M6, drain of M4) at the same voltage as the mirror node (gate and drain of M3):

$$
V_{D4}=V_{G6}=V_{DD}-V_{SG6}=V_{DD}-V_{SG4}=V_{G3}=V_{D3}.
$$

Hence $V_{SD4} = V_{SD3}$ and $V_{DS2} = V_{DS1}$, so the first stage is symmetrically biased and the op amp has zero systematic offset to first order.
