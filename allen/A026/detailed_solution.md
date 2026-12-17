# Detailed solution - A026

Keep the gradual-channel approximation unchanged and replace the constant threshold $V_T$ with its position-dependent linear approximation $V_T(y) = V_{T0} + \alpha\,v(y)$, where $v(y)$ is the channel-to-source potential at position $y$ along the channel ($0 \le y \le L$). Because the local threshold rises toward the drain, the mobile inversion charge falls faster along the channel; integrating the drift current relation from source to drain yields the modified triode-region equation.

### Step 1 — Inversion charge with a position-dependent threshold

Substituting $V_T = V_{T0} + \alpha\,v(y)$ into Eq. (2.3-22), $Q_I(y) = C_{ox}[v_{GS} - v(y) - V_T]$, gives the mobile inversion charge magnitude per unit area:

$$
Q_I(y) = C_{ox}\left[v_{GS} - V_{T0} - (1+\alpha)\,v(y)\right].
$$

The channel potential $v(y)$ now reduces the inversion charge with weight $1+\alpha$ rather than $1$, because raising $v(y)$ simultaneously lowers the local gate-to-channel voltage $v_{GS} - v(y)$ and raises the local threshold voltage via the distributed body effect. For a continuous channel to exist from source to drain (triode region), $Q_I(y) \ge 0$ everywhere, requiring $v_{GS} \ge V_{T0}$ and $v_{DS} \le (v_{GS} - V_{T0})/(1+\alpha)$.

### Step 2 — Drift current relation and integration from source to drain

Under the gradual-channel approximation, an elemental channel segment of width $W$ and length $dy$ has incremental resistance $dR = dy / [W\mu_n Q_I(y)]$ (equivalently, electrons drift at speed $\mu_n\,dv/dy$), so the voltage drop $dv = i_D\,dR$ across $dy$ gives

$$
i_D = W\mu_n Q_I(y)\,\frac{dv}{dy}
\quad\Longrightarrow\quad
i_D\,dy = W\mu_n Q_I(y)\,dv .
$$

Because steady-state drain current $i_D$ is constant at every cross-section $y$, integrate from the source ($y = 0$, $v = 0$) to the drain ($y = L$, $v = v_{DS}$):

$$
\int_0^L i_D\,dy = W\mu_nC_{ox}\int_0^{v_{DS}}\left[v_{GS} - V_{T0} - (1+\alpha)v\right]dv ,
$$

$$
i_DL = W\mu_nC_{ox}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\frac{v_{DS}^2}{2}\right].
$$

### Step 3 — Modified triode equation

Dividing both sides by $L$ gives the rederived Eq. (2.3-27):

$$
i_D = \frac{\mu_nC_{ox}W}{L}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\frac{v_{DS}^2}{2}\right].
$$

As a consistency check, setting $\alpha = 0$ (constant threshold $V_T = V_{T0}$) reduces this expression directly to the original Eq. (2.3-27).

### Step 4 — Consequence for pinch-off and saturation (optional)

Setting $\partial i_D/\partial v_{DS} = 0$ (equivalently $Q_I(L) = 0$, pinch-off at the drain) gives the saturation drain-source voltage and drain current:

$$
v_{DS(\mathrm{sat})} = \frac{v_{GS} - V_{T0}}{1+\alpha},
\qquad
i_{D(\mathrm{sat})} = \frac{\mu_nC_{ox}W}{2(1+\alpha)L}\,(v_{GS} - V_{T0})^2 .
$$

The local threshold increase along the channel lowers both $v_{DS(\mathrm{sat})}$ and $i_{D(\mathrm{sat})}$ by the factor $1+\alpha$.
