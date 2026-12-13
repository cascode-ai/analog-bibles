# Golden Solution - R273

## Reference answer

F is the gate–drain node of $M_3$ and P is the common-source node of $M_1,M_2$. Define $i_R=(v_F-v_P)/R_1$ from F to P and $v_d=v_1-v_2$. Balanced drive uses $v_1=v_d/2$ and $v_2=-v_d/2$.

Linearize about the post-defect saturation bias point with an ideal tail source, unloaded output, and negligible body effect. The NMOS pair shares $g_N,r_N$ and the PMOS pair shares $g_P,r_P$ in the low-frequency model. This matching is an operating-point approximation. The DC shunt through $R_1$ can shift branch currents and output bias. Recompute the bias and linearize there if a device leaves saturation or the small-signal mismatch is appreciable.

Use the DC voltages and overdrives at the post-defect bias point. Diode-connected M₃ is saturated when on. For the other three devices check

$$ V_F-V_P\ge V_{OV1},\qquad V_{out}-V_P\ge V_{OV2},\qquad V_{DD}-V_{out}\ge |V_{OV4}|. $$

$$h=1/R_1,\quad \alpha=g_N+1/r_N,\quad K=1+2g_Pr_P,\quad
 K_a=g_P+1/r_P+K/r_N,\quad K_b=1/r_N+g_P+1/r_P+h.$$

$$v_{out}=\frac{K g_N[\alpha v_1-(\alpha+h)v_2]}{(\alpha+h)K_a+\alpha K_b},\qquad
 A_{v,\mathrm{bal}}=\frac{K g_N(2\alpha+h)}{2[(\alpha+h)K_a+\alpha K_b]}.$$

For balanced drive at high intrinsic gain, expand the rational expression to first order in 1/R₁. Both correction terms in that expression must be small. The expansion omits finite intrinsic-gain corrections.

$$A_v\approx g_N(r_N\|r_P)\left[1-\frac{g_N r_N+g_P r_P}{2g_Ng_P R_1(r_N+r_P)}\right].$$

With $g_N=g_P$, the correction reduces to $1/(2g_PR_1)$ even for unequal output resistances. F and P have low impedances, so a large resistor diverts little signal current. The full nodal equations determine the correction to open-circuit gain.

Finite $R_1$ gives unequal input weights. Driving $v_2$ alone gives a negative $v_{out}/v_2$ and a positive $v_{out}/v_d$.

With 1 mS and 100 kΩ for both pairs and R₁=10 kΩ, the matched model gives +47.52 V/V with the defect and +49.75 V/V without it.

## Grading notes

+2: state the drive and bias assumptions and give the correct exact or general approximate gain. Accept the simplified form with equal transconductances stated. +1: correct trend with wrong correction. 0: KCL only. −2: place the resistor at the output or assert drastic gain loss.
