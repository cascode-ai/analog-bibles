# Golden Solution - R365

## Reference answer

$(W/L)_2 \approx 0.27$ (0.269; e.g., $W = 0.5\ \mu$m, $L \approx 1.86\ \mu$m), from $g_{m2} = 60\ \mu$S. The corresponding overdrive is $V_{GS2} - V_{TH} = 2I_D/g_{m2} \approx 1.67$ V, which is large but realizable under a 3-V supply.

- With the input open, $M_1$ carries exactly $M_2$'s current, so $\overline{I_{n,in}^2} = 4kT/R_D + 4kT\gamma g_{m2}$ ($M_1$ contributes nothing).
- rms condition: $\sqrt{4kT\gamma g_{m2}} = \tfrac15\sqrt{4kT/R_D}$ → $g_{m2} = \dfrac{1}{25\gamma R_D} = 60\ \mu$S.
- $(W/L)_2 = \dfrac{g_{m2}^2}{2\mu_nC_{ox}I_D} = \dfrac{(60\ \mu\mathrm{S})^2}{2(134\ \mu\mathrm{A/V^2})(0.05\ \mathrm{mA})} = 0.269$.
- (With $\gamma = 1$: $g_{m2} = 40\ \mu$S, $(W/L)_2 = 0.119$, overdrive $2.5$ V.)

## Grading notes

+2: $g_{m2} = 1/(25\gamma R_D) = 60\ \mu$S and $(W/L)_2 \approx 0.27$ (0.269, ±5%); checking the resulting overdrive ($V_{ov2} = 2I_D/g_{m2} \approx 1.67$ V) is a plus but not required. +1: correct $g_{m2}$ with a slip in converting to $(W/L)_2$. 0: correct noise expression but the 1/5 ratio applied to the noise power ($g_{m2} = 1/(5\gamma R_D) = 300\ \mu$S, giving $(W/L)_2 \approx 6.72$), clearly stated as such. -2 (asserted as fact): $M_1$'s noise included in the input-referred current, $M_2$'s noise said not to appear in the input-referred current, or a $(W/L)_2$ derived from $g_{m2} = \mu_nC_{ox}(W/L)_2V_{ov2}$ with an invented overdrive.
