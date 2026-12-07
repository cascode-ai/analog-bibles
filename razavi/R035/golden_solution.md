# Golden Solution - R035

## Reference answer

Let $t_1$ be the falling-edge time, after the high-input state has settled. The following analytic sketch uses fixed $V_{TH}=0.7\,\mathrm V$ and neglects body effect, $\lambda$, parasitic capacitances and body-junction current in both phases. These are explicit approximations to Table 2.1.

Here $\mu_nC_{ox}(W/L)$ is the channel-strength factor in $\mathrm{A/V^2}$, and

$$\tau=\frac{C_1}{(2.3\,\mathrm V)\mu_nC_{ox}(W/L)}.$$

### High input and settled pre-edge level

With $V_{in}=3\,\mathrm V$ and $V_{C1}(0)=3\,\mathrm V$, $V_X(0)=0$. The gate and drain are both at 3 V, so the conducting device is saturated:

$$V_X(t)=(2.3\,\mathrm V)\frac{t}{t+2\tau}\ \longrightarrow\ 2.3\,\mathrm V.$$

Thus $V_{C1}(t_1^-)\simeq0.7\,\mathrm V$. This initial 3 V capacitor voltage does not persist until the edge.

### Falling edge and recovery

Capacitor continuity gives $\Delta V_X=\Delta V_{in}=-3\,\mathrm V$:

$$V_X(t_1^-)\simeq2.3\,\mathrm V
\ \longrightarrow\
V_X(t_1^+)\simeq-0.7\,\mathrm V.$$

Afterward X is the source, and $V_{DS}=-V_X<2.3\,\mathrm V-V_X=V_{GS}-V_{TH}$, so recovery is entirely in triode. Using the settled-edge limit,

$$V_X(t)=-
\frac{(3.22\,\mathrm{V^2})e^{-(t-t_1)/\tau}}
{5.3\,\mathrm V-(0.7\,\mathrm V)e^{-(t-t_1)/\tau}}
\ \longrightarrow\ 0,\qquad t\ge t_1.$$

The high-input limit is approached algebraically; a finite $t_1$ gives a slightly lower pre-edge voltage. Retaining the table's body effect instead gives a channel-only pre-edge limit near 1.9652 V. A physical negative excursion also involves the forward-biased body junction and edge/parasitic data. The plotted −0.7 V is a capacitive-coupling result, not a diode-clamp assumption.

![Charging, settled falling edge and recovery](/q/R035/solution-vx.svg)

## Grading notes

- +2: Explain and sketch the complete $0\to2.3\to-0.7\to0\,\mathrm V$ process with the stated ideal assumptions: saturation charging, settled pre-edge condition, a 3 V capacitive drop, then triode recovery. Accept a consistently derived body-effect or fuller model with its assumptions; do not require the ideal numerical levels in that case.
- +1: Correct edge and final value, but one phase, region or model condition is missing.
- 0: Some correct levels without a consistent charging/coupling/recovery argument.
- −2 (asserted for the settled ideal model): Reapply 3 V capacitor charge at the falling edge to obtain −3 V, reverse the jump, or use 2.3 V as the final low-input voltage. A correct 2.3 V pre-edge level earns credit.
