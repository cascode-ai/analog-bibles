# Detailed solution - R275

In the low state $V_{in1}=V_{in,CM}-\Delta V$ and $V_{in2}=V_{in,CM}+\Delta V$, so the gate-to-gate voltage is $2\Delta V$. Take no DC output load, $M_5$ saturated at a fixed $I_{SS}$, and $M_3,M_4$ as a saturated unity mirror. Use matched square-law $M_1,M_2$ with negligible body effect and channel-length modulation.

### Low output state

At the output, $M_4$ supplies current and $M_2$ sinks it. P is the common source of the input pair. KCL at the output and P sets each branch to half the tail current. The higher gate voltage of $M_2$ would draw more current in saturation. The output therefore falls until $M_2$ reaches a triode-region balance.

$$I_{D2}=|I_{D4}|=I_{D1},\qquad I_{D1}+I_{D2}=I_{SS}
\quad\Longrightarrow\quad I_{D1}=I_{D2}=I_{SS}/2.$$

### Source voltage and triode root

Let $\beta=\mu_nC_{ox}(W/L)$ and $V_{Tn}$ be the input-pair threshold. The saturated $M_1$ current sets P, and the $M_2$ gate voltage then sets its overdrive.

$$
 \frac{I_{SS}}2=\frac{\beta}{2}(V_{in1}-V_P-V_{Tn})^2
 =\beta(V_{OV2}V_{DS2}-V_{DS2}^2/2).
 $$

$$u=\sqrt{I_{SS}/\beta},\quad
 V_P=V_{in,CM}-\Delta V-V_{Tn}-u,\qquad V_{OV2}=u+2\Delta V.$$

$$V_{DS2}=V_{OV2}-\sqrt{V_{OV2}^2-u^2},\qquad V_{\min}=V_P+V_{DS2}.$$

For positive swing the smaller root satisfies $0<V_{DS2}<V_{OV2}$. It depends on drive and bias and is independent of common mode in this model. P rises one-for-one with common mode and lifts the low output level by the same amount.

### Region checks and numerical example

Check the headroom of $M_1$, $M_4$, and $M_5$ in that order. N is the $M_1$ drain and $M_3$ gate–drain node, $|V_{OV4}|$ is the PMOS overdrive magnitude, and $V_{T5}$ is the tail-device threshold.

$$ V_N\ge V_{in1}-V_{Tn},\qquad
 V_{\min}\le V_{DD}-|V_{OV4}|,\qquad V_P\ge V_b-V_{T5}.$$

For $\beta=2.68\ \mathrm{mA/V^2}$, $I_{SS}=200\ \mu\mathrm A$, $V_{Tn}=0.7\ \mathrm V$ and $\Delta V=0.1\ \mathrm V$, the equations give $u=0.27318\ \mathrm V$, $V_{OV2}=0.47318\ \mathrm V$, $V_{DS2}=0.08682\ \mathrm V$ and $V_{\min}=V_{in,CM}-0.98636\ \mathrm V$.

For the example also choose $V_{DD}=3\ \mathrm V$, $|V_{Tp}|=0.8\ \mathrm V$, and $\beta_p=0.768\ \mathrm{mA/V^2}$. Then $|V_{OV4}|=\sqrt{I_{SS}/\beta_p}=0.5103\ \mathrm V$ and $V_N=1.690\ \mathrm V$. At common modes 1.5, 1.8 and 2.1 V the maximum required $V_{in1}-V_{Tn}$ is 1.3 V, so $M_1$ stays saturated. The $M_4$ output limit is 2.490 V, above all three low-state outputs. The tail is saturated at all three points provided $V_b-V_{T5}\le0.4268\ \mathrm V$.

| Common mode (V) | P (V) | Low output (V) |
|---|---|---|
|1.5|0.4268|0.5136|
|1.8|0.7268|0.8136|
|2.1|1.0268|1.1136|

The current-steering model with both input devices saturated reaches full steering at $|V_{in2}-V_{in1}|=\sqrt{2}u$. Here $M_2$ operates in triode. The low state instead follows from the node equations and the headroom checks.

With the other ideal assumptions retained and a fixed bulk making the input threshold depend on P, $dV_{\min}/dV_{in,CM}=1/(1+dV_{Tn}/dV_P)$. If low common mode takes $M_5$ out of saturation, recalculate the tail current as a function of P.
