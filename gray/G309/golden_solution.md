# Golden Solution - G309

## Reference answer

$C \approx 7.8$ pF; slew rate $\approx 77$ V/μs, i.e. about 38.5 times the original 2 V/μs.

- Original: input-stage transconductance $g_{mI} = g_{m1} = 10\ \mu\mathrm{A}/26\ \mathrm{mV} = 0.385\ \mathrm{mA/V}$; $\omega_u = g_{mI}/C = (0.385\ \mathrm{mA/V})/(10\ \mathrm{pF}) = 3.85 \times 10^7\ \mathrm{rad/s}$ (6.1 MHz); $\mathrm{SR} = I_{EE}/C = 20\ \mu\mathrm{A}/10\ \mathrm{pF} = 2\ \mathrm{V/\mu s}$.
- PMOS input: with $g_{mI} = g_m = 300\ \mu\mathrm{A/V}$, the same $\omega_u$ requires $C = g_{mI}/\omega_u = (300\ \mu\mathrm{A/V})/(3.85 \times 10^7\ \mathrm{rad/s}) = 7.8\ \mathrm{pF}$.
- New $\mathrm{SR} = I_{EE}/C = 600\ \mu\mathrm{A}/7.8\ \mathrm{pF} = 77\ \mathrm{V/\mu s}$. Improvement factor $= (I_{EE}/g_{mI})_{\text{new}}/(I_{EE}/g_{mI})_{\text{old}} = (600\ \mu\mathrm{A}/300\ \mu\mathrm{A/V})/(20\ \mu\mathrm{A}/0.385\ \mathrm{mA/V}) = 2\ \mathrm{V}/0.052\ \mathrm{V} = 38.5$.

(Note: 77 V/μs is the input-stage-limited slew rate; if the 300-μA second-stage pull-up source in [Fig. 1] is left unchanged, the positive-going slew rate is limited to $300\ \mu\mathrm{A}/7.8\ \mathrm{pF} \approx 38.5\ \mathrm{V/\mu s}$, so the second-stage bias must be raised to $\ge 600\ \mu\mathrm{A}$ to achieve 77 V/μs in both directions.)

## Grading notes

+2: $C$ ≈ 7.8 pF (±5%), new SR ≈ 77 V/μs and improvement ≈ 38–39 times (±5%). +1: correct $C$ and SR with the improvement factor missing or computed against a wrong baseline, or one arithmetic slip. 0: correct method with slips in two quantities, or only $C$ correct. −2 (asserted as fact): $C$ kept at 10 pF (ignoring the unity-gain-frequency constraint), slew rate claimed independent of the input device, or the tail current taken as 300 μA (half) giving SR off by 2 without justification. An answer that gives SR ≈ 77 V/μs and also notes that a rising output is limited by the 300 μA output-stage pull-up to ≈ 38.5 V/μs (unless the second-stage bias is raised to ≥ 600 μA) is equally acceptable.
