# Detailed solution - A130

To find the small-signal ac output resistance $R_{out}$, set $v_{IN} = 0$ (ac ground) together with all dc supplies and bias voltages ($V_{DD}$, ground, $V_{BP}$, and $V_{BN}$), apply a small-signal test voltage $v_{out}$ at the output node, and compute the total output conductance $G_{out} = i_{out}/v_{out} = 1/R_{out}$. Because the input transistor has both its gate and its source at ac ground ($v_{gs} = 0$, $v_{bs} = 0$), it contributes only its drain-source conductance $g_{ds}$.

What distinguishes the six circuits is how the load transistor connects to $v_{out}$:
- If the load's **$v_{gs}$ varies with $v_{out}$**, it contributes a transconductance-sized conductance ($g_m + g_{mbs}$ or $g_m$). This occurs in two ways: in circuits 1 and 2, the load's gate and drain are tied to a dc rail while its **source** is at $v_{out}$ (looking into the source, as in a source follower, which also introduces body effect $g_{mbs}$ because the bulk is fixed); in circuits 3 and 4, the load's source is tied to a dc rail while its **gate and drain** are at $v_{out}$ (diode-connected with $v_{bs} = 0$, so no body effect).
- If **both the gate and the source** of the load are at ac ground and only its **drain** connects to $v_{out}$ (circuits 5 and 6, current-source loads), then $v_{gs} = 0$ and $v_{bs} = 0$, so the load contributes only its $g_{ds}$.

### Step 1 — Common device parameters

In saturation, the standard first-order small-signal parameters are $g_m = \sqrt{2K'(W/L)I}$ and $g_{ds} \approx \lambda I$ (neglecting the $\lambda V_{DS} \ll 1$ term in $1 + \lambda V_{DS}$). With $K'_N = 2K'_P$, $\lambda_N = \lambda_P = \lambda$, identical $W/L$, and equal dc bias current $I$ across all six inverters:

$$
g_{mN} = \sqrt{2}\,g_{mP}, \qquad g_{dsN} = g_{dsP} = \lambda I \ll g_{mP} < g_{mN}.
$$

### Step 2 — Output conductance of each inverter

Reading [Fig. 1], with $v_{IN}$ and all dc rails/biases at ac ground (n-channel bulk at ground, p-channel bulk at $V_{DD}$):

| Circuit | Load connection | Load small-signal voltages | $G_{out} = 1/R_{out}$ |
|---|---|---|---|
| 1 | M2: n-channel, gate & drain at $V_{DD}$, source at $v_{out}$ | $v_{gs2} = v_{bs2} = -v_{out}$ | $g_{mN} + g_{mbsN} + 2\lambda I$ |
| 2 | M1: p-channel, gate & drain at ground, source at $v_{out}$ | $v_{sg1} = v_{sb1} = +v_{out}$ | $g_{mP} + g_{mbsP} + 2\lambda I$ |
| 3 | M2: diode-connected p-channel, gate & drain at $v_{out}$, source at $V_{DD}$ | $v_{sg2} = -v_{out},\ v_{sb2} = 0$ | $g_{mP} + 2\lambda I$ |
| 4 | M1: diode-connected n-channel, gate & drain at $v_{out}$, source at ground | $v_{gs1} = +v_{out},\ v_{bs1} = 0$ | $g_{mN} + 2\lambda I$ |
| 5 | M2: p-channel current source, gate at $V_{BP}$, source at $V_{DD}$, drain at $v_{out}$ | $v_{sg2} = 0,\ v_{sb2} = 0$ | $g_{ds1} + g_{ds2} = 2\lambda I$ |
| 6 | M1: n-channel current source, gate at $V_{BN}$, source at ground, drain at $v_{out}$ | $v_{gs1} = 0,\ v_{bs1} = 0$ | $g_{ds1} + g_{ds2} = 2\lambda I$ |

### Step 3 — Highest output resistance

In circuits 5 and 6 the load is a current source, so the output sees only the two drain resistances in parallel:

$$
R_{out,5} = R_{out,6} = \frac{1}{g_{ds1} + g_{ds2}} = \frac{1}{(\lambda_N + \lambda_P)I} = \frac{1}{2\lambda I}.
$$

In circuits 1–4 the load presents roughly $1/g_m$ (circuits 3 and 4) or $1/(g_m + g_{mbs})$ (circuits 1 and 2), smaller than $R_{out,5,6}$ by a factor of $g_m/(2\lambda I)$ or $(g_m + g_{mbs})/(2\lambda I)$, typically one to two orders of magnitude.

Therefore, **circuits 5 and 6** have the highest ac output resistance, and the two are equal: under the first-order saturation model, $R_{out}$ depends only on $\lambda$ and the dc bias current $I$, which are identical for both circuits. The difference in $K'$ changes the input transconductance $g_m$ (and hence the voltage gain), not the output resistance.
