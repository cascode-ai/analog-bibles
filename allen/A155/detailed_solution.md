# Detailed solution - A155

Write KCL at the three internal nodes of the small-signal model: the drain of M1 (the diode node of M3), the output (drain of M2 and M4), and the common source node. With the capacitors ignored this is a linear system in $v_{d1}$, $v_{out}$ and $v_s$. Solve it for $v_s$, then extract its leading-order form to see why the source node, often assumed to be an ac ground for a differential input, actually moves by a sizable fraction of $v_{id}$.

### Step 1 — Device currents

With $v_{g1}=+v_{id}/2$ and $v_{g2}=-v_{id}/2$, the small-signal drain currents of M1 and M2 (flowing from drain to source) are

$$
i_{d1}=g_{m1}\left(\frac{v_{id}}{2}-v_s\right)+g_{ds1}(v_{d1}-v_s),\qquad
i_{d2}=g_{m2}\left(-\frac{v_{id}}{2}-v_s\right)+g_{ds2}(v_{out}-v_s).
$$

### Step 2 — Node equations

Diode-connected M3 connects D1 to ac ground ($V_{DD}$) with conductance $g_{m3}+g_{ds3}$. The upward current through $1/g_{m3}$ is $i_3=-g_{m3}v_{d1}$, which M4 mirrors into the output as $-g_{m4}v_{d1}$ in parallel with $g_{ds4}$, while the tail resistance $r_{ds5}$ connects S1 = S2 to ac ground:

$$
\begin{aligned}
\text{D1:}\quad & -(g_{m3}+g_{ds3})\,v_{d1}=i_{d1},\\
\text{D2 = D4:}\quad & -g_{m4}v_{d1}-g_{ds4}v_{out}=i_{d2},\\
\text{S1 = S2:}\quad & i_{d1}+i_{d2}=g_{ds5}v_s .
\end{aligned}
$$

### Step 3 — Exact solution

Apply the matching conditions $g_{m1}=g_{m2}$, $g_{ds1}=g_{ds2}$, $g_{m3}=g_{m4}$, and $g_{ds3}=g_{ds4}$. Solving the D1 and D2 = D4 equations for $v_{d1}$ and $v_{out}$ gives

$$
(g_{m3}+g_{ds1}+g_{ds3})\,v_{d1}=-g_{m1}\frac{v_{id}}{2}+(g_{m1}+g_{ds1})\,v_s,
$$

$$
(g_{ds1}+g_{ds3})\,v_{out}=g_{m1}\frac{v_{id}}{2}+(g_{m1}+g_{ds1})\,v_s-g_{m3}\,v_{d1}.
$$

Adding $i_{d1}+i_{d2}=g_{ds5}v_s$ at S1 = S2 cancels $\pm g_{m1}v_{id}/2$ and leaves

$$
(2g_{m1}+2g_{ds1}+g_{ds5})\,v_s=g_{ds1}(v_{d1}+v_{out}).
$$

Forming $v_{d1}+v_{out}$ from the first two equations eliminates $v_{d1}$ and $v_{out}$ cleanly:

$$
v_{d1}+v_{out}=\frac{g_{m1}g_{m3}\,v_{id}+2(g_{ds1}+g_{ds3})(g_{m1}+g_{ds1})\,v_s}{(g_{ds1}+g_{ds3})(g_{m3}+g_{ds1}+g_{ds3})}.
$$

Substituting this into the source-node equation and collecting $v_s$ yields the exact expression:

$$
\begin{aligned}
v_s &= \frac{g_{ds1}g_{m1}g_{m3}\,v_{id}}{(g_{ds1}+g_{ds3})\left[2(g_{m1}+g_{ds1})(g_{m3}+g_{ds3})+g_{ds5}(g_{m3}+g_{ds1}+g_{ds3})\right]} \\[6pt]
&= \frac{g_{ds1}g_{m1}g_{m3}\,v_{id}}{(g_{ds1}+g_{ds3})\left[2g_{m1}g_{m3}+2g_{m1}g_{ds3}+2g_{m3}g_{ds1}+g_{m3}g_{ds5}+2g_{ds1}g_{ds3}+g_{ds1}g_{ds5}+g_{ds3}g_{ds5}\right]} .
\end{aligned}
$$

### Step 4 — Leading-order form

In the typical regime $g_{ds}\ll g_m$, we can also obtain the dominant behavior directly from KCL without assuming $v_s=0$.

1. At D1, neglecting $g_{ds1}$ and $g_{ds3}$ relative to $g_{m3}$ gives $-g_{m3}v_{d1}\approx g_{m1}(v_{id}/2-v_s)$, so $v_{d1}$ is only of order $(g_{m1}/g_{m3})v_{id}$.
2. Substituting $-g_{m4}v_{d1}=-g_{m3}v_{d1}\approx g_{m1}(v_{id}/2-v_s)$ into the D2 = D4 equation cancels $-g_{m1}v_s$ on both sides (and $g_{ds2}v_s\ll g_{ds2}v_{out}$), leaving the full differential output swing even though $v_s\neq 0$:

$$
v_{out}\approx\frac{g_{m1}}{g_{ds2}+g_{ds4}}\,v_{id}.
$$

3. In the source-node equation $(2g_{m1}+2g_{ds1}+g_{ds5})\,v_s=g_{ds1}v_{d1}+g_{ds2}v_{out}$, the terms $g_{ds1}v_{d1}$ and $(2g_{ds1}+g_{ds5})v_s$ are $O(g_{ds})v_{id}$, much smaller than $2g_{m1}v_s$ and $g_{ds2}v_{out}$, which are $O(g_m)v_{id}$. Hence $-2g_{m1}v_s+g_{ds2}v_{out}\approx 0$, giving

$$
v_s\approx\frac{g_{ds2}}{2g_{m1}}\,v_{out}=\frac{g_{ds2}}{2(g_{ds2}+g_{ds4})}\,v_{id}=\frac{g_{ds1}}{2(g_{ds1}+g_{ds3})}\,v_{id},
$$

which matches the limit of the exact expression when the $2g_{m1}g_{m3}$ term dominates the bracket. Back-substituting into D1 confirms that $v_{d1}\approx -\dfrac{g_{m1}}{g_{m3}}\left(\dfrac{v_{id}}{2}-v_s\right)\approx -\dfrac{g_{ds4}}{g_{ds2}+g_{ds4}}\dfrac{g_{m1}}{2g_{m3}}\,v_{id}$ (not $-g_{m1}v_{id}/(2g_{m3})$, because $v_s$ reduces $v_{gs1}$ substantially, yet $v_{d1}$ remains of order $v_{id}\ll v_{out}$).

Notice that $v_s$ is in phase with $v_{id}$. With $g_{ds}=\lambda I_D$ and equal branch currents, $g_{ds2}/(g_{ds2}+g_{ds4})=\lambda_N/(\lambda_N+\lambda_P)$. For illustrative CMOS parameters $\lambda_N=0.04\ \mathrm{V^{-1}}$ and $\lambda_P=0.05\ \mathrm{V^{-1}}$, $v_s\approx 0.22\,v_{id}$: not small at all. (With illustrative values $g_{m1}=104.9\ \mu\mathrm{S}$, $g_{m3}=50\ \mu\mathrm{S}$ at $I_D=25\ \mu\mathrm{A}$ per input/load device and tail current $I_{D5}=50\ \mu\mathrm{A}$, i.e. $g_{ds1}=1\ \mu\mathrm{S}$, $g_{ds3}=1.25\ \mu\mathrm{S}$, $g_{ds5}=2\ \mu\mathrm{S}$, the exact formulas give $v_s=0.213\,v_{id}$, $v_{d1}=-0.573\,v_{id}$, and $v_{out}=46.0\,v_{id}$.)

### Step 5 — Why the source voltage is not zero

The two halves have very different drain loads. M1's drain sits on the low-impedance diode M3 and moves only on the order of $v_{id}$ (tiny compared with $v_{out}$), while M2's drain is the high-impedance output and swings by the full output voltage $v_{out}$. Through $r_{ds2}$, that large swing injects a current $g_{ds2}v_{out}$ into the common source node that has no counterpart on the M1 side. The circuit is therefore not symmetric for a differential signal, and the source node must move until the transconductances of M1 and M2 absorb this current. If both drains had equal loads (so $v_{d1}=-v_{d2}$ by symmetry, or equivalently $g_{m3}=0$ in the exact formula), or if $r_{ds1}=r_{ds2}\to\infty$ ($g_{ds1}=g_{ds2}\to 0$), the drain-to-source coupling imbalance would vanish and $v_s\to 0$.
