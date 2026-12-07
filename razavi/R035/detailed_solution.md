# Detailed solution - R035

**Approach:** Separate the initial high-input charging interval, the falling edge at $t=t_1$, and recovery. Assume the high-input state has settled before the edge, as requested in the review; do not impose the initial 3 V capacitor voltage again at $t_1$.

### Model and time convention

Let $t=0$ mark the initial capacitor condition while $V_{in}=3\,\mathrm V$, and let $t_1$ be the later falling-edge time. The gate stays at $V_{DD}=3\,\mathrm V$. The capacitor voltage is $V_{C1}=V_{in}-V_X$, with the indicated top-positive polarity.

For the analytic waveform, use the ideal long-channel square-law approximation with $V_{TH}=V_{TH0}=0.7\,\mathrm V$. Neglect body effect ($\gamma=0$ in this approximation), channel-length modulation ($\lambda=0$), parasitic capacitances, gate current and body-junction current throughout both intervals. This is an explicit simplification of the nonzero parameters in Table 2.1, not a statement that the table sets them to zero.

The channel-strength factor is $\mu_nC_{ox}(W/L)$ in $\mathrm{A/V^2}$, where $\mu_n$ is mobility, $C_{ox}$ is oxide capacitance per area, and $W/L$ is transistor width-to-length ratio. Define the recovery time scale

$$\tau=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)}.$$

The settled-edge approximation requires a sufficiently long high interval, $t_1\gg\tau$. Exact square-law charging has an algebraic tail and reaches its limiting value only asymptotically. The finite-$t_1$ correction is given below; no numerical pulse width is assumed.

### 1. High input: saturation charging

Initially $V_{C1}(0)=3\,\mathrm V$ and $V_{in}(0)=3\,\mathrm V$, so

$$V_X(0)=3\,\mathrm V-3\,\mathrm V=0.$$

While input stays high, the gate and drain are both at 3 V and X is the source:

$$V_{GS}=V_{DS}=3\,\mathrm V-V_X,\qquad V_{GD}=0.$$

The saturation test $V_{DS}\ge V_{GS}-V_{TH}$ holds whenever the channel conducts. The source current raises $V_X$ and reduces the top-positive capacitor voltage. Since input is constant, X-node KCL is

$$C_1\frac{dV_X}{dt}
=\frac{\mu_nC_{ox}(W/L)}{2}(2.3\,\mathrm V-V_X)^2.$$

Integrating from $V_X(0)=0$ gives

$$
\frac{1}{2.3\,\mathrm V-V_X(t)}-\frac{1}{2.3\,\mathrm V}
=\frac{\mu_nC_{ox}(W/L)}{2C_1}t,
$$

and therefore

$$V_X(t)=(2.3\,\mathrm V)\frac{t}{t+2\tau},\qquad 0\le t<t_1.$$

For example, $V_X(2\tau)=1.15\,\mathrm V$ and $V_X(20\tau)=2.09091\,\mathrm V$, illustrating the slow approach. Under the specified settled-before-edge approximation,

$$V_X(t_1^-)\simeq2.3\,\mathrm V,\qquad V_{C1}(t_1^-)\simeq0.7\,\mathrm V.$$

This is the pre-edge state, not the final state after the input falls.

### 2. Falling edge: capacitor voltage continuity

For an ideal zero-duration input edge, finite channel current cannot transfer an impulse of charge. With no other capacitive paths, $V_{C1}$ is continuous, hence $\Delta V_X=\Delta V_{in}=-3\,\mathrm V$:

$$V_X(t_1^+)=V_X(t_1^-)-3\,\mathrm V\simeq-0.7\,\mathrm V.$$

The −0.7 V value here follows from stored capacitor voltage and the settled ideal threshold; it is not an assumed body-diode clamp. If the high interval is finite, the exact ideal jump starts instead from

$$V_X(t_1^-)=
(2.3\,\mathrm V)\frac{t_1}{t_1+2\tau},\qquad
V_X(t_1^+)=
-0.7\,\mathrm V-\frac{(4.6\,\mathrm V)\tau}{t_1+2\tau}.$$

Thus the ideal edge is always a 3 V drop, while the −0.7 V endpoint is its settled-high limit.

### 3. Low input: triode recovery

After the edge, the top channel terminal is at 0 V and X is negative, so X remains the electrical source:

$$V_{GS}=3\,\mathrm V-V_X,\qquad V_{DS}=-V_X.$$

For every negative $V_X$,

$$V_{DS}=-V_X<2.3\,\mathrm V-V_X=V_{GS}-V_{TH}.$$

The channel therefore stays in triode. In the settled-edge approximation, at $t_1^+$ its terminal voltages are $V_{GS}=3.7\,\mathrm V$, $V_{DS}=0.7\,\mathrm V$ and

$$I_D(t_1^+)=\mu_nC_{ox}(W/L)
[(3.0\,\mathrm V)(0.7\,\mathrm V)-(0.7\,\mathrm V)^2/2]
=(1.855\,\mathrm{V^2})\mu_nC_{ox}(W/L).$$

The channel current flows into X, discharging $C_1$ and raising $V_X$. Its full triode equation is

$$C_1\frac{dV_X}{dt}
=\mu_nC_{ox}(W/L)\left[-(2.3\,\mathrm V)V_X+\frac{V_X^2}{2}\right].$$

### 4. Exact recovery and late-time limit

Separate variables directly in $V_X$. A dimensionless logarithmic ratio, including its initial value, is

$$
\ln\left[
\frac{-V_X(t)}{4.6\,\mathrm V-V_X(t)}
\frac{5.3\,\mathrm V}{0.7\,\mathrm V}
\right]
=-\frac{t-t_1}{\tau}.
$$

Solving for the original node voltage gives

$$
V_X(t)=
-\frac{(3.22\,\mathrm{V^2})e^{-(t-t_1)/\tau}}
{5.3\,\mathrm V-(0.7\,\mathrm V)e^{-(t-t_1)/\tau}},
\qquad t\ge t_1.
$$

At $t=t_1^+$ this is $-3.22/4.6\,\mathrm V=-0.7\,\mathrm V$, and its initial slope is $0.806522\,\mathrm V/\tau$, consistent with $I_D(t_1^+)/C_1$. The slope stays positive and decreases as X approaches zero. At late times,

$$V_X(t)\simeq-(0.607547\,\mathrm V)e^{-(t-t_1)/\tau},\qquad
R_{on}\simeq\frac{1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)},\quad \tau=R_{on}C_1.$$

Ultimately both capacitor plates are at 0 V, so $V_X\to0$, $V_{C1}\to0$ and $I_D\to0$.

![High-input charging, settled falling edge and triode recovery](/q/R035/solution-vx.svg)

The left panel shows the exact algebraic charging law; the right panel uses the settled-high limit at the later edge. The two panels have separate time scales, so the faster recovery remains visible. The limiting 2.3 V pre-edge plateau is not assigned to a finite point on the charging curve.

### 5. What changes with the full device data

Table 2.1 gives $\gamma=0.45\,\mathrm{V^{1/2}}$ and $\lambda=0.1\,\mathrm{V^{-1}}$. With grounded bulk, body effect is already relevant during the nonnegative high-input interval. Retaining it changes the ideal channel cutoff level to the root of

$$3\,\mathrm V-V_X=
0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})
[\sqrt{0.9\,\mathrm V+V_X}-\sqrt{0.9\,\mathrm V}],$$

namely $V_X\simeq1.965197\,\mathrm V$. With only the explicit $C_1$ coupling, the corresponding ideal drop ends at about −1.034803 V, rather than −0.7 V. Channel-length modulation also changes the transient charging law.

Once X is negative, its junction to the grounded p-type bulk is forward biased. For a finite edge, junction current and unshown capacitances can limit the negative excursion and change recovery. The table gives junction quantities per unit area or length, but junction geometry, transistor size, $C_1$ and input slew are not specified. A unique physical minimum or recovery time cannot be calculated from the listed data. Do not extend the reverse-bias body-effect formula into strong forward bias. The plotted analytic waveform deliberately excludes these effects.

**Common mistake:** Applying the initial 3 V capacitor voltage again at $t_1$. It has changed during the high-input charging interval.

**Common mistake:** Confusing the 2.3 V pre-edge limiting level with the final 0 V level after recovery.

**Common mistake:** Treating the ideal −0.7 V coupling result as proof of a universal diode clamp.
