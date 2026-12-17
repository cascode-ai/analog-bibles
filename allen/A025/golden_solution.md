# Golden Solution - A025

## Reference answer

$V_T \approx 0.763\ \mathrm{V}$ at $V_{SB} = 2\ \mathrm{V}$ (with $V_{T0} \approx 0.306\ \mathrm{V}$ and $\gamma \approx 0.578\ \mathrm{V^{1/2}}$ at $T = 300\ \mathrm{K}$).

- Fermi potentials and work-function difference ($V_t = 0.0259\ \mathrm{V}$, $n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$): $\phi_F(\text{substrate}) = -V_t\ln(N_A/n_i) = -0.377\ \mathrm{V}$ ($2|\phi_F| = 0.753\ \mathrm{V}$), $\phi_F(\text{gate}) = V_t\ln(N_D/n_i) = 0.563\ \mathrm{V}$, so $\phi_{MS} = \phi_F(\text{substrate}) - \phi_F(\text{gate}) = -0.940\ \mathrm{V}$.
- Oxide capacitance: $C_{ox} = \varepsilon_{ox}/t_{ox} = 3.9(8.854\times10^{-14})/(200\times10^{-8}) = 1.727\times10^{-7}\ \mathrm{F/cm^2}$.
- Charge terms ($\varepsilon_{Si} = 11.7\varepsilon_0 = 1.036\times10^{-12}\ \mathrm{F/cm}$, $q = 1.6\times10^{-19}\ \mathrm{C}$): $Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(2|\phi_F|)} = -8.66\times10^{-8}\ \mathrm{C/cm^2}$ $\Rightarrow -Q_{b0}/C_{ox} = 0.501\ \mathrm{V}$; $Q_{ss}/C_{ox} = qN_{ss}/C_{ox} = 1.6\times10^{-9}/(1.727\times10^{-7}) = 0.0093\ \mathrm{V}$.
- Zero-bias threshold and body-effect coefficient: $V_{T0} = \phi_{MS} - 2\phi_F - Q_{b0}/C_{ox} - Q_{ss}/C_{ox} = -0.9397 + 0.7533 + 0.5013 - 0.0093 = 0.306\ \mathrm{V}$; $\gamma = \sqrt{2q\varepsilon_{Si}N_A}/C_{ox} = 0.578\ \mathrm{V^{1/2}}$.
- Threshold at $V_{SB} = 2\ \mathrm{V}$: $V_T = V_{T0} + \gamma\left(\sqrt{2|\phi_F| + V_{SB}} - \sqrt{2|\phi_F|}\right) = 0.306 + 0.578\left(\sqrt{2.753} - \sqrt{0.753}\right) = 0.306 + 0.457 = 0.763\ \mathrm{V}$.

## Grading notes

+2: $V_T = 0.74\text{–}0.78\ \mathrm{V}$ with $V_{T0} \approx 0.31\ \mathrm{V}$ and $\gamma \approx 0.58\ \mathrm{V^{1/2}}$ (or an equivalent direct calculation of the extra depletion charge). +1: correct method with one slip that moves $V_T$ by less than $\approx 0.05\ \mathrm{V}$ (e.g. $Q_{ss}$ term with the wrong sign). 0: $V_{T0}$ and $\gamma$ correct but the body-effect step done wrong, or the body effect right with $V_{T0}$ badly wrong. −2 (asserted as fact): $V_{SB}$ treated as lowering $V_T$, $2|\phi_F|$ replaced by $|\phi_{MS}| = 0.94\ \mathrm{V}$ (giving $0.736\ \mathrm{V}$) or by $|\phi_F|$, or a result off by more than $0.1\ \mathrm{V}$ from a wrong sign in $\phi_{MS}$ or $Q_{b0}$.
