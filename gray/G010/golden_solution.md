# Golden Solution - G010

## Reference answer

Use the forward-active hybrid-$\pi$ model with the room-temperature thermal voltage $V_T=26\,\mathrm{mV}$. The controlling voltage is $v_1=v_{B'}-v_{E'}$, and the dependent current $g_mv_1$ flows from C′ to E′.

| Relation | Value |
|---|---|
| $g_m=I_C/V_T$, $r_\pi=\beta_0/g_m$ | 7.69 mS, 13.0 kΩ |
| $r_o=1/(\eta g_m)$, $r_\mu=5\beta_0r_o$ | 130 kΩ, 65 MΩ |
| $C_\pi=\tau_F g_m+C_{je}$, $C_{je}\approx2C_{je0}$ | 155 fF |
| $C_\mu=C_{\mu0}/\sqrt{1+V_{CB}/\psi_0}$ | 3.94 fF |
| $C_{cs}=C_{cs0}/\sqrt{1+V_{CS}/\psi_0}$ | 6.95 fF |
| $r_b$, $r_c$, $r_{ex}$ | 200 Ω, 100 Ω, 4 Ω |

Use the forward-bias approximation $C_{je}\approx2C_{je0}$ for the emitter junction and the abrupt-junction square-root law for the two reverse-biased junctions.

![Hybrid-π circuit with internal nodes, current-source direction and element values](/q/G010/solution-hybrid-pi.svg)

## Grading notes

- +2: correct topology and all values within ±5%, including $g_m$, $r_\pi$, $r_o$, $r_\mu$, $C_\pi$, $C_\mu$, $C_{cs}$ and the given $r_b$, $r_c$, $r_{ex}$.
- +1: correct topology with one value wrong through a slip, or with one parasitic element omitted. Award +1 if the only difference is tying $C_{cs}$ to the substrate from terminal C outside $r_c$. This is a minor difference in how a distributed junction is lumped, with $r_c C_{cs}\approx0.7\,\mathrm{ps}$ here.
- 0: correct topology with two or three wrong values, for example treating $\eta$ as $1/V_A$ in the $r_o$ calculation or using the zero-bias capacitances for $C_\mu$ and $C_{cs}$.
- −2 (asserted as fact): wrong topology, such as tying $C_\mu$ or $r_\mu$ to the emitter, putting $r_b$ in the emitter lead, or putting $C_{cs}$ across collector and emitter, or several values wrong through formula errors such as $r_\pi=g_m/\beta_0$, $C_b=\tau_F/g_m$, or $r_o=\eta/g_m$.
