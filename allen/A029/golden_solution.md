# Golden Solution - A029

## Reference answer

$V_{T0} \approx 0.650$ V, $\gamma \approx 0.882\ \mathrm{V^{1/2}}$.

At $T = 300$ K ($kT/q = 0.0259$ V, $n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$, $\varepsilon_{Si} = 11.7\varepsilon_0$, $\varepsilon_{ox} = 3.9\varepsilon_0$):

- Fermi potentials and work-function difference: $\phi_F(\text{sub}) = -V_t\ln(N_A/n_i) = -0.399$ V, $\phi_F(\text{gate}) = V_t\ln(N_D/n_i) = 0.527$ V, $\phi_{MS} = \phi_F(\text{sub}) - \phi_F(\text{gate}) = -0.926$ V, $-2\phi_F(\text{sub}) = 0.797$ V.
- Oxide capacitance: $C_{ox} = \varepsilon_{ox}/t_{ox} = 1.727\times10^{-7}\ \mathrm{F/cm^2}$.
- Charge terms: $Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A|-2\phi_F(\text{sub})|} = -1.36\times10^{-7}\ \mathrm{C/cm^2} \Rightarrow -Q_{b0}/C_{ox} = 0.788$ V; $Q_{ss} = qN_{ss} = 1.6\times10^{-9}\ \mathrm{C/cm^2} \Rightarrow Q_{ss}/C_{ox} = 0.0093$ V.
- Zero-bias threshold voltage: $V_{T0} = \phi_{MS} - 2\phi_F(\text{sub}) - Q_{b0}/C_{ox} - Q_{ss}/C_{ox} = -0.926 + 0.797 + 0.788 - 0.0093 = 0.650$ V.
- Body factor: $\gamma = \sqrt{2q\varepsilon_{Si}N_A}/C_{ox} = 1.523\times10^{-7}/1.727\times10^{-7} = 0.882\ \mathrm{V^{1/2}}$.

## Grading notes

+2: $V_{T0}$ = 0.63–0.67 V and $\gamma$ = 0.86–0.90 $\mathrm{V^{1/2}}$. +1: one of the two right and the other off by a single slip (e.g. $Q_{ss}$ sign, giving 0.668 V). 0: correct method with errors in both, or only $\gamma$ correct. −2 (asserted as fact): sign errors in $\phi_{MS}$ or $Q_{b0}$ giving values off by more than 0.2 V (e.g. negative $V_{T0}$), or $\gamma$ with $N_A$ replaced by the gate doping.
