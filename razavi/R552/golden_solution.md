# Golden Solution - R552

## Reference answer

$I_{SS} \propto 1/\mu \propto T^{3/2}$, i.e., a fractional TC of $+1.5/T = +5\times10^{-3}\ \mathrm{K}^{-1} = +0.5\,\%/\mathrm{K}$ ($+5000\ \mathrm{ppm/K}$) at $T = 300\ \mathrm{K}$.
- For a balanced square-law differential pair in saturation (neglecting channel-length modulation), $g_m = \sqrt{2\mu C_{ox}(W/L)(I_{SS}/2)} = \sqrt{\mu C_{ox}(W/L)I_{SS}}$. Keeping $g_mR_D$ temperature-independent requires $\mu I_{SS}$ constant, so $I_{SS} \propto 1/\mu \propto T^{3/2}$ and $(1/I_{SS})(\partial I_{SS}/\partial T) = +3/(2T) = +0.5\,\%/\mathrm{K}$ at $300\ \mathrm{K}$.
- Circuit: a constant-$g_m$ ($\beta$-multiplier) bias. Two NMOS devices in saturation with aspect ratios $(W/L)_N$ and $K(W/L)_N$ ($K > 1$), an identical 1:1 PMOS current mirror, and a resistor $R_S$ in the source of the wider NMOS give (neglecting body effect and channel-length modulation) $I = \dfrac{2}{\mu_nC_{ox}(W/L)_NR_S^2}\left(1 - \dfrac{1}{\sqrt K}\right)^2 \propto 1/\mu_n$. Mirror this current into the tail (using the same NMOS device type as the pair). The pair's $g_m$ then equals $(\text{constant})/R_S$, so $g_mR_D \propto R_D/R_S$: zero TC if $R_S$ has zero TC, and also with resistor TC if $R_S$ is made of the same material as $R_D$.
- Rougher / room-temperature approximations: a plain PTAT current ($\propto T$, $+1/T \approx +0.33\,\%/\mathrm{K}$ at $300\ \mathrm{K}$) only partly tracks (cutting the gain TC to one-third, $-0.083\,\%/\mathrm{K}$); a weighted combination of PTAT and superlinear (e.g., equal parts PTAT and PTAT² at $300\ \mathrm{K}$) or a scaled PTAT-minus-constant/CTAT current (e.g., $I_{\mathrm{PTAT}} - I_{\mathrm{const}}$ with $I_{\mathrm{const}} = I_{\mathrm{PTAT}}/3$ at $300\ \mathrm{K}$) matches the exact $+0.5\,\%/\mathrm{K}$ TC at $300\ \mathrm{K}$ and closely approximates $T^{3/2}$ near room temperature.

## Grading notes

+2: Derives $I_{SS} \propto 1/\mu \propto T^{3/2}$ (fractional TC $= +1.5/T = +0.5\,\%/\mathrm{K}$ or $+5000\ \mathrm{ppm/K}$ at $300\ \mathrm{K}$) from $g_m = \sqrt{\mu C_{ox}(W/L)I_{SS}}$, and designs either (i) a circuit that produces a current $\propto 1/\mu$ — typically the constant-$g_m$ ($\beta$-multiplier) bias with $K > 1$ and resistor $R_S$ in the source of the wider NMOS (ideally matched to $R_D$) mirrored into the tail — or (ii) a clearly specified approximation circuit quantitatively shown to achieve the $+1.5/T = +0.5\,\%/\mathrm{K}$ TC at $300\ \mathrm{K}$ (such as equal parts PTAT + PTAT² or a properly scaled PTAT-minus-constant/CTAT current).

+1: Correct temperature requirement ($I_{SS} \propto T^{3/2}$, $+0.5\,\%/\mathrm{K}$ at $300\ \mathrm{K}$) with a plain PTAT current proposed as the rough approximation (noting $T$ vs. $T^{3/2}$ or $+0.33\,\%/\mathrm{K}$ vs. $+0.5\,\%/\mathrm{K}$); or the constant-$g_m$ circuit properly proposed without deriving the $T^{3/2}$ exponent or numeric TC; or correct derivation with a minor sizing/mirroring omission (e.g., not stating $K > 1$).

0: Required temperature dependence correct, but no circuit is presented, an unsuitable circuit is presented only tentatively, or $R_S$ is placed in the source of the smaller NMOS (yielding no nonzero bias solution) without checking the loop KVL.

-2 (asserted as fact): Fundamental sign, exponent, or device-model error — tail current decreasing with $T$, concluding $I_{SS} \propto T^{3/4}$ (ignoring the square root on $I_{SS}$), presenting a zero-TC (bandgap-derived) tail current as the solution, or using $g_m \propto \mu I_{SS}$ for a square-law MOSFET.
