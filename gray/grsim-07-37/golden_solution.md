# Golden Solution - grsim-07-37

## Reference answer

**(a) Hand analysis**

- **DC bias and small-signal parameters:** With $V_{DD} = 5\ \mathrm{V}$, $V_O = 2.5\ \mathrm{V}$, and grounded substrate, $M_2$ is diode-connected in saturation with $V_{GS2} = V_{SB2} = 2.5\ \mathrm{V}$:
  $$V_{t2} = 0.7 + 0.4\left(\sqrt{0.6 + 2.5} - \sqrt{0.6}\right) = 1.094\ \mathrm{V},\qquad I_D = \tfrac12(60\ \mu\mathrm{A/V^2})(4)(2.5 - 1.094)^2 = 237\ \mu\mathrm{A}.$$
  For $M_1$ in saturation ($V_{SB1} = 0$, $V_{t1} = 0.7\ \mathrm{V}$), $V_{ov1} = \sqrt{2(237.1\ \mu\mathrm{A})/(60\ \mu\mathrm{A/V^2}\cdot 100)} = 0.281\ \mathrm{V}$, so the dc input is $V_i = V_{GS1} = 0.981\ \mathrm{V}$. Hence $g_{m1} = 1.69\ \mathrm{mA/V}$, $g_{m2} = 0.337\ \mathrm{mA/V}$, and $g_{mb2} = \frac{0.4}{2\sqrt{3.1}}\,g_{m2} = 0.0383\ \mathrm{mA/V}$ ($g_{m2} + g_{mb2} = 0.376\ \mathrm{mA/V}$).
- **Low-frequency gain:** Load resistance $R_L = 1/(g_{m2} + g_{mb2}) = 2.66\ \mathrm{k\Omega}$, giving
  $$A_v = -\frac{g_{m1}}{g_{m2} + g_{mb2}} = -4.49\quad (13.0\ \mathrm{dB}).$$
- **Capacitances and ZVTC bandwidth:** With $C_{ox} = 1.73\ \mathrm{fF/\mu m^2}$ and junction factor $1/\sqrt{1 + 2.5/0.6} = 0.440$, we obtain $C_{gs1} = 145\ \mathrm{fF}$, $C_{gd1} = 30.0\ \mathrm{fF}$, $C_{db1} = 35.2\ \mathrm{fF}$, $C_{gs2} = 5.8\ \mathrm{fF}$, and $C_{sb2} = 1.4\ \mathrm{fF}$ ($C_{gd2}$, $C_{sb1}$, and $C_{db2}$ are ac-shorted; total output capacitance $C_{\text{out}} = 100 + 35.2 + 5.81 + 1.41 = 142.4\ \mathrm{fF}$). Zero-value time constants:
  - $C_{gs1}$: $R_S = 1\ \mathrm{k\Omega} \implies 0.145\ \mathrm{ns}$;
  - $C_{gd1}$: $R_S + R_L + g_{m1}R_LR_S = 8.15\ \mathrm{k\Omega} \implies 0.245\ \mathrm{ns}$;
  - $C_{\text{out}}$: $142.4\ \mathrm{fF}\times 2.66\ \mathrm{k\Omega} = 0.379\ \mathrm{ns}$.
  Summing gives $T_0 = 0.769\ \mathrm{ns}$ and $f_{-3\text{dB}} \approx 1/(2\pi T_0) = 207\ \mathrm{MHz}$.

**(a) SPICE simulation and 0–5 V bias sweep**

- **Nominal bias ($V_i = 0.981\ \mathrm{V}$, $V_O = 2.50\ \mathrm{V}$, $I_D = 237\ \mu\mathrm{A}$):** Gain $= -4.49$ ($13.04\ \mathrm{dB}$); $-3\ \mathrm{dB}$ bandwidth $= 238\ \mathrm{MHz}$ (half-power $-3.01\ \mathrm{dB}$; $237\ \mathrm{MHz}$ at $-3.00\ \mathrm{dB}$); dominant pole $= 1.54\times10^9\ \mathrm{rad/s}$ ($245\ \mathrm{MHz}$); **second most dominant pole $= 8.32\times10^9\ \mathrm{rad/s}$ ($1.32\ \mathrm{GHz}$)**; RHP zero $= +5.62\times10^{10}\ \mathrm{rad/s}$ ($8.95\ \mathrm{GHz}$). The ZVTC estimate ($207\ \mathrm{MHz}$) is $13\%$ conservative, as expected with $p_2/p_1 \approx 5.4$.
- **Bandwidth vs. $V_i \in [0, 5]\ \mathrm{V}$:**
  - $V_i < 0.7\ \mathrm{V}$: $M_1$ is cut off (zero dc gain; $-3\ \mathrm{dB}$ bandwidth undefined).
  - Saturation ($0.7\ \mathrm{V} < V_i \le 1.39\ \mathrm{V}$; triode edge at $V_i = 1.393\ \mathrm{V}$, $V_O = 0.693\ \mathrm{V}$): dc gain remains near $-4.56$ to $-4.25$, while bandwidth rises monotonically from turn-on ($110\ \mathrm{MHz}$ at $0.80\ \mathrm{V}$, $238\ \mathrm{MHz}$ at $0.981\ \mathrm{V}$, $322\ \mathrm{MHz}$ at $1.20\ \mathrm{V}$, and $367\ \mathrm{MHz}$ at $1.393\ \mathrm{V}$).
  - Triode ($1.39\ \mathrm{V} < V_i \le 5.0\ \mathrm{V}$): gain magnitude drops rapidly ($3.7\ \mathrm{dB}$ at $1.45\ \mathrm{V}$, crosses $0\ \mathrm{dB}$ near $1.50\ \mathrm{V}$, $-13.1\ \mathrm{dB}$ at $2.0\ \mathrm{V}$, $-23.8\ \mathrm{dB}$ at $3.0\ \mathrm{V}$, and $-34.6\ \mathrm{dB}$ at $5.0\ \mathrm{V}$), while the $-3\ \mathrm{dB}$ bandwidth keeps rising ($629\ \mathrm{MHz}$ at $2.0\ \mathrm{V}$, $930\ \mathrm{MHz}$ at $3.0\ \mathrm{V}$, $5.23\ \mathrm{GHz}$ at $4.0\ \mathrm{V}$, and $17.2\ \mathrm{GHz}$ at $5.0\ \mathrm{V}$). Above $\sim 3.5\ \mathrm{V}$, the RHP zero $\omega_z = g_{m1}/C_{gd1}$ drops close to $|\omega_{p1}|$, nearly cancelling the dominant-pole magnitude roll-off so the $-3\ \mathrm{dB}$ frequency shifts out toward the second pole.

![Simulated −3-dB bandwidth versus dc input voltage from 0 to 5 V (ngspice)](/q/grsim-07-37/solution-bandwidth.svg)

**(b) Short-channel effects ($\mathcal{E}_c = 1.5\times10^6\ \mathrm{V/m}$)**

$$R_{SX1} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(100\times10^{-6})} = 111\ \Omega,\qquad R_{SX2} = \frac{1}{(1.5\times10^6)(60\times10^{-6})(4\times10^{-6})} = 2.78\ \mathrm{k\Omega}.$$

Keeping the same bias current and placing $R_{SX1}$, $R_{SX2}$ in series with the sources of the grounded-substrate 4-terminal MOSFETs (with all device capacitances moved to the lower ends of $R_{SX1}$ and $R_{SX2}$, i.e., ground and output):
- $M_1$ has $g_{mb1} = \frac{0.4}{2\sqrt{0.6}}\,g_{m1} = 0.435\ \mathrm{mA/V}$, so its effective transconductance is $G_{m1} = g_{m1}/[1 + (g_{m1} + g_{mb1})R_{SX1}] = 1.365\ \mathrm{mA/V}$.
- $M_2$'s load resistance becomes $R_L = R_{SX2} + 1/(g_{m2} + g_{mb2}) = 5.44\ \mathrm{k\Omega}$.
- Low-frequency gain: $A_v = -G_{m1}R_L = -7.42$ ($17.4\ \mathrm{dB}$).
- Time constants: $C_{gs1}$ sees $R_S \implies 0.145\ \mathrm{ns}$; $C_{gd1}$ sees $R_S + R_L + G_{m1}R_LR_S = 13.86\ \mathrm{k\Omega} \implies 0.416\ \mathrm{ns}$; $C_{\text{out}}$ sees $5.44\ \mathrm{k\Omega} \implies 0.775\ \mathrm{ns}$. Thus $T_0 = 1.336\ \mathrm{ns}$ and $f_{-3\text{dB}} \approx 119\ \mathrm{MHz}$ (exact linear SPICE: $-7.42$, $131\ \mathrm{MHz}$).
- *Alternative body-effect conventions:* (1) If $g_{mb1}$ is omitted on $M_1$ ($G_{m1} = g_{m1}/(1 + g_{m1}R_{SX1}) = 1.42\ \mathrm{mA/V}$) while keeping $R_L = 5.44\ \mathrm{k\Omega}$, then $A_v = -7.73$ ($17.8\ \mathrm{dB}$), $T_0 = 1.345\ \mathrm{ns}$, and $f_{-3\text{dB}} \approx 118\ \mathrm{MHz}$ (exact: $130\ \mathrm{MHz}$). (2) If $v_{bs}$ is also referenced to the lower end of $R_{SX}$ on both transistors (so velocity saturation does not perturb $v_{bs}$), then $G_{m1} = 1.42\ \mathrm{mA/V}$, $R_L = (1 + g_{m2}R_{SX2})/(g_{m2} + g_{mb2}) = 5.16\ \mathrm{k\Omega}$, $A_v = -7.32$ ($17.3\ \mathrm{dB}$), $T_0 = 1.284\ \mathrm{ns}$, and $f_{-3\text{dB}} \approx 124\ \mathrm{MHz}$ (exact: $136\ \mathrm{MHz}$).
- In every case, the large $R_{SX2}$ of the narrow load transistor $M_2$ roughly doubles the load resistance while $R_{SX1}$ only mildly degenerates $M_1$, so velocity saturation **increases the gain and reduces the bandwidth**.

## Grading notes

- **+2:** Complete and accurate across parts (a) and (b): (a) hand gain $-4.49$ ($\pm 5\%$) including $M_2$ body effect and ZVTC $f_{-3\text{dB}}$ in $195\text{–}220\ \mathrm{MHz}$; SPICE gives $f_{-3\text{dB}} \approx 235\text{–}242\ \mathrm{MHz}$, second pole $\approx 1.25\text{–}1.4\ \mathrm{GHz}$, and a full $0\text{–}5\ \mathrm{V}$ plot showing cutoff for $V_i < 0.7\ \mathrm{V}$, monotonic rise through saturation ($\approx 0.1\text{–}0.37\ \mathrm{GHz}$ up to $V_i \approx 1.39\ \mathrm{V}$), and continued rise in triode up to $5\ \mathrm{V}$; (b) correct $R_{SX1} = 111\ \Omega$ and $R_{SX2} = 2.78\ \mathrm{k\Omega}$, gain in $-7.1\text{ to }-7.9$ and ZVTC $f_{-3\text{dB}}$ in $112\text{–}128\ \mathrm{MHz}$ (accepting all three consistent body-effect conventions: literal 4-terminal with $g_{mb1}$ giving $-7.42$ / $119\ \mathrm{MHz}$, omitting $g_{mb1}$ giving $-7.73$ / $118\ \mathrm{MHz}$, or external-$v_{bs}$ giving $-7.32$ / $124\ \mathrm{MHz}$; exact 2-pole SPICE $\approx 129\text{–}137\ \mathrm{MHz}$ is also acceptable if clearly identified).
- **+1:** Minor arithmetic/rounding slips or one secondary omission (for example, omitting the second-pole SPICE extraction or truncating the sweep plot before $5\ \mathrm{V}$ while capturing cutoff, saturation, and triode qualitatively), with core physics and both parts substantially correct.
- **0:** Roughly half of the required deliverables are correct (e.g., part (a) hand calculation is sound, but SPICE simulation/sweep or part (b) is missing or seriously flawed).
- **−1:** Major conceptual omissions in both parts (such as dropping Miller resistance on $C_{gd1}$ or missing $R_{SX2}$ while still recognizing the basic topology).
- **−2 (asserted as fact):** Body effect of $M_2$ ignored with a claim that it is negligible here, taking the gain as $-\sqrt{100/4} = -5$ as the final answer without justification, or a short-channel analysis that claims velocity saturation reduces the gain (missing that the narrow load's $R_{SX2}$ dominates).
