# Golden Solution - grsim-06-22

## Reference answer

Hand design ($L_{\text{eff}} = 1 - 2(0.09) = 0.82\ \mu\mathrm{m}$; $\lambda_n = 0.02/0.82 \approx 0.0244\ \mathrm{V}^{-1}$, $\lambda_p = 0.04/0.82 \approx 0.0488\ \mathrm{V}^{-1}$):

Overdrive from the swing:
- The output can rise to $V_{DD} - V_{SD4} - |V_{ov}|$, where $V_{SD4} = V_{DD} - V_{BIAS2} = |V_{ov}| + 0.1\ \mathrm{V}$, and fall to $-V_{SS} + (|V_{ov}| + 0.1\ \mathrm{V}) + |V_{ov}|$.
- Swing $= 3.3 - 4|V_{ov}| - 0.2 \ge 2.5\ \mathrm{V}$ gives $|V_{ov}| \le 0.15\ \mathrm{V}$. Choosing the maximum swing-limited overdrive $|V_{ov}| = 0.15\ \mathrm{V}$ for all active devices gives an output range of $\pm 1.25\ \mathrm{V}$ ($2.50\ \mathrm{V}$ p-p).

Device sizes ($W/L_{\text{eff}} = 2I_D/(\mu C_{ox}V_{ov}^2)$, drawn width $W = 0.82\ \mu\mathrm{m} \times W/L_{\text{eff}}$ at $L = 1\ \mu\mathrm{m}$):
- n-channel at $100\ \mu\mathrm{A}$: $W/L_{\text{eff}} = 45.8$, $W = 37.6\ \mu\mathrm{m}$ ($M_{1A}$, $M_{2A}$, $M_{21}$, $M_{22}$, $M_{33}$, $M_{34}$).
- n-channel at $200\ \mu\mathrm{A}$: $W/L_{\text{eff}} = 91.6$, $W = 75.1\ \mu\mathrm{m}$ ($M_{11}$, $M_{12}$, $M_{25}$).
- p-channel at $100\ \mu\mathrm{A}$: $W/L_{\text{eff}} = 137$, $W = 112.7\ \mu\mathrm{m}$ ($M_1$, $M_2$, $M_3$, $M_4$, $M_{3A}$, $M_{4A}$, $M_{23}$, $M_{24}$, $M_{31}$, $M_{32}$).
- p-channel at $200\ \mu\mathrm{A}$: $W/L_{\text{eff}} = 275$, $W = 225.3\ \mu\mathrm{m}$ ($M_5$, $M_{35}$).
- Bias circuit ($25\ \mu\mathrm{A}$ per branch): n-channel $W/L_{\text{eff}} = 11.5$, $W = 9.39\ \mu\mathrm{m}$ ($M_{101}$–$M_{104}$, $M_{109}$, $M_{110}$, $M_{113}$); p-channel $W/L_{\text{eff}} = 34.3$, $W = 28.2\ \mu\mathrm{m}$ ($M_{105}$, $M_{107}$, $M_{108}$, $M_{111}$, $M_{112}$).

Triode devices and bias voltages:
- With $M_{105}$ saturated at $|V_{ov}| = 0.15\ \mathrm{V}$ and $V_{SD106} = |V_{ov}| + 0.1 = 0.25\ \mathrm{V}$, ignoring body effect gives $\tfrac{1}{2}(W/L)_{105}V_{ov}^2 = (W/L)_{106}\left(V_{ov}V_{DS} + \tfrac{1}{2}V_{DS}^2\right)$, so $(W/L)_{106}/(W/L)_{105} = 0.164$: hand estimates $(W/L)_{106} \approx 5.6$ ($W_{106} \approx 4.61\ \mu\mathrm{m}$) and $(W/L)_{114} \approx 1.9$ ($W_{114} \approx 1.54\ \mu\mathrm{m}$).
- In SPICE (with $\gamma = 0.25\ \mathrm{V}^{1/2}$, $2\phi_F = 0.66\ \mathrm{V}$), the body effect on $M_{105}$ and $M_{113}$ ($|V_{SB}| = 0.25\ \mathrm{V}$, $\Delta|V_t| \approx 35\ \mathrm{mV}$) increases the overdrive of $M_{106}$ and $M_{114}$, lowering the width ratio to $0.145$: $W_{106} = 4.08\ \mu\mathrm{m}$ ($(W/L_{\text{eff}})_{106} = 4.98$) and $W_{114} = 1.36\ \mu\mathrm{m}$ ($(W/L_{\text{eff}})_{114} = 1.66$).
- Bias voltages: $V_{BIAS1} = V_{DD} - 0.85 = +0.80\ \mathrm{V}$, $V_{BIAS2} = V_{DD} - 0.25 = +1.40\ \mathrm{V}$, $V_{BIAS3} = -V_{SS} + 0.25 = -1.40\ \mathrm{V}$, $V_{BIAS4} = -V_{SS} + 0.85 = -0.80\ \mathrm{V}$.

Gain (hand estimate and SPICE verification):
- $G_m = g_{m1} = 1.33\ \mathrm{mS}$; $r_{on}(100\ \mu\mathrm{A}) = 410\ \mathrm{k}\Omega$, $r_{op}(100\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$, $r_{on}(200\ \mu\mathrm{A}) = 205\ \mathrm{k}\Omega$.
- Auxiliary gains $A_1 \approx A_2 \approx g_m(r_{on}\parallel r_{op}) \approx 1.33\ \mathrm{mS}\times 137\ \mathrm{k}\Omega \approx 182$.
- $R_{up} \approx (A_1+1)g_{m4A}r_{o4A}r_{o4} \approx 183\times 56.0\ \mathrm{M}\Omega \approx 10.3\ \mathrm{G}\Omega$, and similarly $R_{down} \approx (A_2+1)g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12}) \approx 10.3\ \mathrm{G}\Omega$, giving $R_{out} \approx 5.1\ \mathrm{G}\Omega$.
- Hand dc gain: $A_v \approx 1.33\ \mathrm{mS}\times 5.13\ \mathrm{G}\Omega \approx 6.8\times 10^6$ ($137\ \mathrm{dB}$), versus $\approx 3.7\times 10^4$ ($91\ \mathrm{dB}$) without active cascodes.
- Unloaded SPICE open-loop dc gain (using an ac-open dc feedback path whose impedance is $\gg R_{out}$): $A_v = 8.22\times 10^6$ ($138.3\ \mathrm{dB}$), with $R_{out} = 5.86\ \mathrm{G}\Omega$, $A_1 = 187$, and $A_2 = 181$ (slightly higher than the hand estimate due to channel-length modulation on $g_{m1}, r_o$ and the body transconductance $g_{mb}$ of $M_{2A}, M_{4A}$). The output swing with $M_{2A}, M_{4A}$ saturated is $-1.25\ \mathrm{V}$ to $+1.25\ \mathrm{V}$ ($2.50\ \mathrm{V}$ p-p).

Headroom at the $A_1$/$A_2$ input pairs ($M_{22}$ and $M_{32}$):
- The $A_1$ inputs sit at $V_{BIAS2} = V_{DD} - 0.25\ \mathrm{V}$ and its output (gate of $M_{4A}$) sits one $V_{SG4A}$ lower, so $V_{GD22} = |V_{tp4A}| + |V_{ov4A}| \approx 0.735 + 0.144 = 0.879\ \mathrm{V}$ (including $M_{4A}$'s body effect). $M_{22}$ stays saturated only because its larger $V_{SB} \approx 2.00\ \mathrm{V}$ raises $V_{tn22}$ to $\approx 0.904\ \mathrm{V}$, leaving a saturation margin $V_{DS22} - V_{ov22} = V_{tn22} - |V_{tp4A}| - |V_{ov4A}| \approx 23\text{–}26\ \mathrm{mV}$ in SPICE (without body effect, hand analysis would put $M_{22}$ in triode). $M_{32}$ in $A_2$ is the p-channel mirror image ($\approx 23\text{–}25\ \mathrm{mV}$ margin).
- Thus at the swing-limited choice $|V_{ov}| = 0.15\ \mathrm{V}$, every active transistor meets the $100\ \mathrm{mV}$ margin except $M_{22}$ and $M_{32}$. Because their margin equals $V_{tn22} - |V_{tp4A}| - |V_{ov}|$, strictly satisfying $\ge 100\ \mathrm{mV}$ on all 43 active transistors simultaneously with equal overdrives requires lowering $|V_{ov}|$ to $\le 0.089\ \mathrm{V}$ (e.g., $|V_{ov}| = 0.08\ \mathrm{V}$ gives $\approx 111\ \mathrm{mV}$ margin on $M_{22}/M_{32}$ and $2.78\ \mathrm{V}$ swing, at the cost of $3.5\times$ larger device widths and approaching moderate/weak inversion).

With $V_{t0} = 0.6\ \mathrm{V}$ (NMOS) / $-0.8\ \mathrm{V}$ (PMOS):
- $M_{22}$'s gate-drain voltage rises to $|V_{tp4A}| + |V_{ov4A}| \approx 0.97\ \mathrm{V}$ ($\approx 0.95\ \mathrm{V}$ ignoring $M_{4A}$'s body effect), while its threshold with body effect falls to $V_{tn22} \approx 0.81\ \mathrm{V}$. **$M_{22}$** is pushed deep into triode ($V_{DS22} = 0.061\ \mathrm{V} < V_{DS,sat22} = 0.221\ \mathrm{V}$), whereas $M_{21}$ remains saturated ($V_{DS21} = 0.264\ \mathrm{V} > 0.151\ \mathrm{V}$) because diode-connected $M_{23}$ holds its drain higher.
- The gain of $A_1$ collapses from $187$ to $0.38$, $V_{SD3}/V_{SD4}$ fall from $0.248\ \mathrm{V}$ to $0.180\ \mathrm{V}$, and the gain boost of $M_{3A}/M_{4A}$ is lost.
- The op-amp gain drops by roughly a factor of $61$ ($35.7\ \mathrm{dB}$), from $8.22\times 10^6$ ($138.3\ \mathrm{dB}$) to $1.34\times 10^5$ ($102.6\ \mathrm{dB}$), set by the degraded p-side cascode $R_{up} \approx [(1+A_1)g_{m4A} + g_{mb4A}]r_{o4A}r_{o4} \approx 96\ \mathrm{M}\Omega$ (roughly $g_{m1}g_{m4A}r_{o4A}r_{o4} \sim 10^5$ once $A_1 \ll 1$). The $A_2$ side actually improves ($M_{32}$'s gate-drain voltage drops to $\approx 0.78\ \mathrm{V}$, well below $|V_{tp32}| \approx 1.00\ \mathrm{V}$, raising its margin to $216\ \mathrm{mV}$), but $R_{out} = R_{up}\parallel R_{down}$ is limited by the p-side.

## Grading notes

A correct SPICE verification (with an unloaded ac testbench whose feedback impedance is $\gg R_{out}$) shows:
- At $V_{t0} = \pm 0.7\ \mathrm{V}$ and $\gamma = 0.25\ \mathrm{V}^{1/2}$ with $|V_{ov}| = 0.15\ \mathrm{V}$: after tuning $W_{106} \approx 4.08\ \mu\mathrm{m}$ and $W_{114} \approx 1.36\ \mu\mathrm{m}$ ($\approx 0.145\times$ of $W_{105}, W_{113}$; hand ratio $0.164$), all transistors except $M_{106}/M_{114}$ are saturated, with $\ge 100\ \mathrm{mV}$ margins everywhere except $M_{22}/M_{32}$ ($\approx 20\text{–}30\ \mathrm{mV}$ margin; reporting this accurately is correct), an output swing $\ge 2.5\ \mathrm{V}$ p-p, and an unloaded open-loop dc gain of $\approx 7\text{–}9\times 10^6$ ($\approx 137\text{–}138\ \mathrm{dB}$). An alternative equal-overdrive design with smaller $|V_{ov}| \le 0.089\ \mathrm{V}$ that strictly meets the $100\ \mathrm{mV}$ margin on $M_{22}/M_{32}$ as well (yielding larger swing and correspondingly higher dc gain) is also fully acceptable.
- At $V_{t0} = 0.6\ \mathrm{V} / -0.8\ \mathrm{V}$: a large gain drop (nearly two orders of magnitude, $\approx 60\times$ for $|V_{ov}| = 0.15\ \mathrm{V}$, to $\sim 1.3\times 10^5$), traced to $M_{22}$ in $A_1$ entering triode, collapsing $A_1$'s gain and eliminating the p-side cascode gain boost.

Scoring:
- `+2`: sizes consistent with $|V_{ov}| = 0.15\ \mathrm{V}$ (or a valid smaller equal $|V_{ov}| \le 0.089\ \mathrm{V}$) and the given currents, correct SPICE tuning of $W_{106}$ and $W_{114}$, unloaded open-loop gain of the right order ($\sim 8\times 10^6$ at $|V_{ov}| = 0.15\ \mathrm{V}$), and the correct explanation of the threshold-shift gain collapse via $M_{22}$ in $A_1$ entering triode.
- `+1`: design and SPICE sizing correct, but the threshold-change explanation is vague (e.g., "headroom is reduced") without identifying $M_{22}$ / $A_1$ entering triode, or the testbench slightly loads the $\mathrm{G}\Omega$ output node while preserving the qualitative gain collapse.
- `0`: design uses a wrong overdrive (e.g., $0.2\ \mathrm{V}$, violating the $2.5\ \mathrm{V}$ swing with $100\ \mathrm{mV}$ margins) or omits the SPICE verification/tuning, but the remaining hand analysis and threshold-shift mechanism are mostly consistent.
- `-1`: major errors in either the sizing/bias design or the shifted-threshold analysis (e.g., claiming the wrong auxiliary amplifier fails or miscomputing multiple branch currents/sizes).
- `-2`: sizes that contradict the currents/overdrives by large factors, or claiming that the gain stays unchanged or increases with the shifted thresholds.
