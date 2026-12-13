# Golden Solution - R275

## Reference answer

In the low state $V_{in1}=V_{in,CM}-\Delta V$ and $V_{in2}=V_{in,CM}+\Delta V$, so the gate-to-gate voltage is $2\Delta V$. Take no DC output load, $M_5$ saturated at a fixed $I_{SS}$, and $M_3,M_4$ as a saturated unity mirror. Use matched square-law $M_1,M_2$ with negligible body effect and channel-length modulation.

At the output, $M_4$ supplies current and $M_2$ sinks it. P is the common source of the input pair. KCL at the output and P sets each branch to half the tail current. The higher gate voltage of $M_2$ would draw more current in saturation. The output therefore falls until $M_2$ reaches a triode-region balance.

$$I_{D2}=|I_{D4}|=I_{D1},\qquad I_{D1}+I_{D2}=I_{SS}
\quad\Longrightarrow\quad I_{D1}=I_{D2}=I_{SS}/2.$$

Let $\beta=\mu_nC_{ox}(W/L)$ and $V_{Tn}$ be the input-pair threshold. The saturated $M_1$ current sets P, and the $M_2$ gate voltage then sets its overdrive.

$$u=\sqrt{I_{SS}/\beta},\quad
 V_P=V_{in,CM}-\Delta V-V_{Tn}-u,\qquad V_{OV2}=u+2\Delta V.$$

$$V_{DS2}=V_{OV2}-\sqrt{V_{OV2}^2-u^2},\qquad V_{\min}=V_P+V_{DS2}.$$

For positive swing the smaller root satisfies $0<V_{DS2}<V_{OV2}$. It depends on drive and bias and is independent of common mode in this model. P rises one-for-one with common mode and lifts the low output level by the same amount.

Check the headroom of $M_1$, $M_4$, and $M_5$ in that order. N is the $M_1$ drain and $M_3$ gate–drain node, $|V_{OV4}|$ is the PMOS overdrive magnitude, and $V_{T5}$ is the tail-device threshold.

$$ V_N\ge V_{in1}-V_{Tn},\qquad
 V_{\min}\le V_{DD}-|V_{OV4}|,\qquad V_P\ge V_b-V_{T5}.$$

With the other ideal assumptions retained and a fixed bulk making the input threshold depend on P, $dV_{\min}/dV_{in,CM}=1/(1+dV_{Tn}/dV_P)$. If low common mode takes $M_5$ out of saturation, recalculate the tail current as a function of P.

## Grading notes

+2: explain the triode balance of M₂ and common-mode tracking of P with the region assumptions. +1: identify the P floor but omit current balance. 0: describe headroom without linking it to P. −2: assert that the low output is independent of common mode or falls as common mode rises.
