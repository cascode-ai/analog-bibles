# Detailed solution - G270

Apply Blackman's impedance formula with the controlled source $g_{m2}v_{gs2}$ of $M_2$ as the reference element:

$$
R_{out}=R_{out}(g_{m2}{=}0)\,\frac{1+\mathcal{R}(\text{port shorted})}{1+\mathcal{R}(\text{port open})}.
$$

### Step 1 — Small-signal circuit

All transistors operate in the active (saturation) region with $\gamma=0$, so body effect is absent ($g_{mb2}=0$). The fixed supplies $V_{DD}$, $-V_{SS}$, and $V_{\mathrm{BIAS}}$ are ac grounds. The gate of $M_1$ is tied to the diode-connected $M_3$; $M_3$ is biased by $R$ from the fixed supplies and carries no small-signal excitation, so the gate of $M_1$ is at ac ground ($v_{g1}=0$). Since $v_{s1}=0$ as well, $v_{gs1}=0$ and $M_1$ appears only as its output resistance $r_{o1}$ from node $S$ (the source of $M_2$) to ground; its $g_{m1}$ does not enter.

Because the op amp has infinite input impedance (drawing zero current from node $S$) and zero output impedance, it compares $v_S$ with the ac-grounded $V_{\mathrm{BIAS}}$ at its non-inverting input and drives the gate of $M_2$ to $v_G=-a\,v_S$, giving

$$
v_{gs2}=v_G-v_S=-(1+a)\,v_S .
$$

With $g_{mb2}=0$, $M_2$ consists solely of the controlled current source $g_{m2}v_{gs2}$ (from drain $D$ to source $S$) in parallel with $r_{o2}$.

### Step 2 — Resistance with the reference source killed

With $g_{m2}=0$, the controlled source $g_{m2}v_{gs2}$ is open-circuited and $M_2$ reduces to $r_{o2}$ in series with $r_{o1}$ to ground (no current enters the op amp input):

$$
R_{out}(g_{m2}{=}0)=r_{o1}+r_{o2}.
$$

### Step 3 — Return ratio with the output port shorted

Replace $g_{m2}v_{gs2}$ by an independent test current source $i_t$ directed from drain $D$ to source $S$. With the drain shorted to ac ground ($v_D=0$), $i_t$ is injected into node $S$, which sees $r_{o1}$ and $r_{o2}$ in parallel to ground:

$$
v_S=i_t\,(r_{o1}\parallel r_{o2}),\qquad
g_{m2}v_{gs2}=-(1+a)\,g_{m2}(r_{o1}\parallel r_{o2})\,i_t ,
$$

$$
\mathcal{R}_{sc}=\mathcal{R}(\text{port shorted})=-\frac{g_{m2}v_{gs2}}{i_t}=(1+a)\,g_{m2}(r_{o1}\parallel r_{o2}).
$$

### Step 4 — Return ratio with the output port open

With the drain node $D$ open-circuited, node $D$ connects only to $i_t$ and $r_{o2}$. By KCL at node $D$, the current $i_t$ leaving node $D$ and entering node $S$ must return from node $S$ back to node $D$ through $r_{o2}$ (forming a closed loop between $D$ and $S$, with $v_D-v_S=-i_t r_{o2}$). Hence no net current enters $r_{o1}$: $v_S=0$, the op amp output $v_G=-a\,v_S$ and $v_{gs2}$ are zero, and

$$
\mathcal{R}_{oc}=\mathcal{R}(\text{port open})=0 .
$$

### Step 5 — Output resistance

Substituting $R_{out}(g_{m2}{=}0)$, $\mathcal{R}_{sc}$, and $\mathcal{R}_{oc}$ into Blackman's formula gives

$$
R_{out}=(r_{o1}+r_{o2})\left[1+(1+a)\,g_{m2}(r_{o1}\parallel r_{o2})\right]=r_{o1}+r_{o2}+(1+a)\,g_{m2}r_{o1}r_{o2}\approx a\,g_{m2}r_{o1}r_{o2},
$$

using $(r_{o1}+r_{o2})(r_{o1}\parallel r_{o2})=r_{o1}r_{o2}$, where the final approximation holds for $a\gg 1$ and $a\,g_{m2}(r_{o1}\parallel r_{o2})\gg 1$. Setting $a=0$ recovers the ordinary cascode output resistance $r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}$, so the op amp increases the output resistance by roughly a factor of $1+a$. Because $M_1$ and $M_2$ carry the same drain current (infinite op amp input impedance) with $(W/L)_1=(W/L)_2$ and $\gamma=0$, to first order (neglecting channel-length modulation in $g_m$) $g_{m1}=g_{m2}$, so the result may also be written with $g_{m1}$; physically, however, the factor comes from $M_2$.
