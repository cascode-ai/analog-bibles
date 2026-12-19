# Golden Solution - G044

## Reference answer

From Fig. 2.74, $W=10\ \mu\mathrm m$ and $L_{\rm drwn}=1\ \mu\mathrm m$. For the first-order estimate use $L_{\rm eff}\simeq L_{\rm drwn}-2L_d=0.82\ \mu\mathrm m$, retaining the tabulated depletion-width slope for $r_o$. With $C_{ox}=\epsilon_{ox}/t_{ox}=4.32\ \mathrm{fF/\mu m^2}$ and $k'=\mu_nC_{ox}\approx194\ \mu\mathrm{A/V^2}$, $V_{ov}=\sqrt{2I_D/(k'W/L_{\rm eff})}=0.13\ \mathrm V<V_{DS}$, so use the saturation model.

| Quantity | Model | Estimate |
|---|---|---:|
| $g_m$ | $\sqrt{2k'(W/L_{\rm eff})I_D}$ | 308 μA/V |
| $g_{mb}$ | $g_m\gamma/[2\sqrt{2\phi_f+V_{SB}}]$ with the background-doping approximation | 11.2 μA/V |
| $r_o$ | $L_{\rm eff}/[I_D(dX_d/dV_{DS})]$ | 2.05 MΩ |
| $C_{gs}$ | $(2/3)WL_{\rm eff}C_{ox}+WC_{ol}$ | 27.1 fF |
| $C_{gd}$ | $WC_{ol}$ | 3.5 fF |

In the body-effect estimate, $\gamma=\sqrt{2q\epsilon_{Si}N_A}/C_{ox}=0.094\ \mathrm{V^{1/2}}$ and $2\phi_f=2V_T\ln(N_A/n_i)=0.66\ \mathrm V$ at room temperature. Resolving the specified vertical box implant gives about 15.5 μA/V for $g_{mb}$ under the same length approximation.

For each junction use bottom area $A_j=10\ \mu\mathrm m^2$, field-oxide perimeter $P_j=12\ \mu\mathrm m$, and $C_j(V_R)=A_jC_{j0}(1+V_R/\psi_0)^{-0.5}+P_jC_{jsw0}(1+V_R/\psi_0)^{-0.4}$. This gives $C_{sb}=11.4\ \mathrm{fF}$ at $V_{SB}=1\ \mathrm V$ and $C_{db}=8.27\ \mathrm{fF}$ at $V_{DB}=V_{DS}+V_{SB}=3\ \mathrm V$.

## Grading notes

Seven quantities. +2: all within ±10% of the reference, with either perimeter convention for $C_{sb}$, $C_{db}$ (12 μm excluding the gate edge, or the full 22 μm: 19.8 fF and 14.4 fF) and either consistent $(1+\lambda V_{DS})$ convention. A justified vertical box-implant estimate of $g_{mb}\approx15.5$ μA/V is also accepted. +1: five or six of seven right (e.g. junction capacitances left at zero bias, giving 16.4 fF for both; the overlap term omitted from $C_{gs}$; or $dX_d/dV_{DS}$ = 0.02 taken directly as λ in V⁻¹, giving 2.5 MΩ — count each affected quantity separately). 0: about half right (e.g. $g_m$, $r_o$, $C_{gs}$, $C_{gd}$ right but body effect and junctions wrong). −2 (asserted as fact): $C_{gs}$ using the full $WLC_{ox}$ in saturation with $C_{gd}$ also containing channel charge, $g_{mb}$ larger than $g_m$, $r_o$ off by more than 2× from a wrong λ, or capacitances off by 10× from a unit error.
