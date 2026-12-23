# Golden Solution - G140

## Reference answer

$Q_7$: 0.15 mA; $Q_5$, $Q_6$: ≈ 0.146 mA; $Q_2$: ≈ 0.566 mA; $Q_3$: ≈ 3.78 µA; $Q_4$: ≈ 0.566 mA; $Q_1$: ≈ 0.146 mA (retaining exact diode $\alpha_{Fn} = 150/151$ and exact output KCL: $I_{C5} = I_{C6} = 0.145$ mA, $I_D = 0.146$ mA, $I_{C2} = I_{C4} = 0.563$ mA, $|I_{C3}| = 3.75\ \mu$A, $I_{C1} = 0.146$ mA).
- Loop from the base of $Q_2$ to the base of $Q_3$: $V_{BE6} + V_{BE5} = V_{BE2} + |V_{BE3}|$. Taking $I_{C5} = I_{C6} \approx I_D$ ($\alpha_{Fn} = 150/151 \approx 1$), $I_D^2/I_{Sn}^2 = I_{C2}|I_{C3}|/(I_{Sn}I_{Sp})$, i.e. $I_{C2}|I_{C3}| = I_D^2(I_{Sp}/I_{Sn}) = I_D^2/10$.
- Composite pnp ($Q_3$–$Q_4$): $Q_3$'s collector current is $Q_4$'s base current, $I_{C4} = 150|I_{C3}|$ (so the composite acts as a pnp with effective saturation current $I_{S,\text{comp}} \approx \beta_{Fn}I_{Sp} = 15\,I_{Sn}$). With $V_o = 0$ V (no load current), $Q_2$'s emitter current equals the composite's emitter current: $I_{C2}(151/150) = |I_{C3}|(31/30) + 150|I_{C3}|$, so $|I_{C3}| = I_{C2}/150.03 \approx I_{C2}/150$.
- Then $I_{C2}^2/150 = I_D^2/10 \Rightarrow I_{C2} = \sqrt{15}\,I_D = 3.873\,I_D$; accounting for $Q_2$'s base current, $I_D = 0.15\ \mathrm{mA} - I_{C2}/150$, giving $I_D = 0.1462$ mA, $I_{C2} = 0.566$ mA, $|I_{C3}| = 3.78\ \mu$A, and $I_{C4} = 0.566$ mA.
- $Q_1$ sinks the diode current plus $Q_3$'s base current ($|I_{B3}| = 3.78\ \mu\mathrm{A}/30 = 0.126\ \mu$A): $I_{C1} \approx 0.146$ mA. All transistors are forward-active ($|V_{CE}| \approx 14.4$–15.0 V $\gg V_{CE(\text{sat})} = 0.2$ V; $Q_5$, $Q_6$ at $V_{BC} = 0$).

## Grading notes

- **+2**: Uses the pnp $I_S$ ratio, the composite current gain ($I_{C4} = 150|I_{C3}|$), and $Q_2$'s base current ($I_D = 0.15\ \mathrm{mA} - I_{B2} < 0.15\ \mathrm{mA}$), obtaining $Q_2$ and $Q_4 \approx 0.56$–0.57 mA (0.54–0.58 mA), $Q_3 \approx 3.7$–3.8 µA ($\approx I_{C2}/150$), diodes $Q_5$, $Q_6$ and $Q_1 \approx 0.145$–0.147 mA (0.143–0.149 mA), and $Q_7 = 0.15$ mA. Both $I_{C5} = I_{C6} \approx I_D$ ($I_{C2} = I_{C4} = 0.566$ mA, $|I_{C3}| = 3.78\ \mu$A) and exact $\alpha_{Fn} = 150/151$ ($I_{C5} = I_{C6} = 0.145$ mA, $I_{C2} = I_{C4} = 0.563$ mA, $|I_{C3}| = 3.75\ \mu$A) earn full credit.
- **+1**: Same structure (correct $I_S$ ratio and composite scaling) but $Q_2$'s base current is neglected ($I_D = 0.15$ mA, $I_{C2} = I_{C4} \approx 0.581$ mA, $|I_{C3}| \approx 3.87\ \mu$A, $I_{C1} \approx 0.15$ mA), or a small arithmetic/rounding slip.
- **0**: Output currents taken equal to the diode current (0.15 mA, ignoring the $I_S$ ratio and composite scaling) with the rest consistent.
- **−2** (asserted as fact): $Q_4$ current equal to $Q_3$'s current, the composite treated as a single pnp with $I_S = 10^{-15}$ A (giving $Q_2$ and $Q_4$ currents off by more than a factor of 3, $\approx 0.047$ mA), or $Q_1$ carrying the output-stage current.
