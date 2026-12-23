# Golden Solution - A132

## Reference answer

$A_v \approx -43.6$ V/V and $f_{-3\,\mathrm{dB}} \approx 283$ kHz.

- Derivation: with both devices saturated (bulks tied to their respective supply rails, so no body effect), the small-signal model at the output is $g_{m1}v_{in}$ and $g_{m2}v_{in}$ (both gates at $v_{in}$, both sources at ac ground) in parallel with $r_{ds1}$ and $r_{ds2}$. KCL: $(g_{m1} + g_{m2})v_{in} + (g_{ds1} + g_{ds2})v_{out} = 0$, so $v_{out}/v_{in} = -(g_{m1} + g_{m2})/(g_{ds1} + g_{ds2})$. Under the standard $\lambda_i V_{DSi} \ll 1$ small-signal approximation, substituting $g_{mi} = \sqrt{2K'_i(W_i/L_i)I_D}$ and $g_{dsi} = \lambda_i I_D$ gives the stated form; the gain falls as $1/\sqrt{I_D}$.
- Numbers: $g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(5)(200\ \mu\mathrm{A})} = 469.04\ \mu\mathrm{S}$, $g_{m2} = \sqrt{2(50\ \mu\mathrm{A/V^2})(5)(200\ \mu\mathrm{A})} = 316.23\ \mu\mathrm{S}$ ($g_{m1} + g_{m2} = 785.27\ \mu\mathrm{S} \approx 785.3\ \mu\mathrm{S}$), and $g_{ds1} + g_{ds2} = (0.04 + 0.05)\ \mathrm{V^{-1}} \cdot 200\ \mu\mathrm{A} = 18\ \mu\mathrm{S}$. Thus $A_v = -785.27\ \mu\mathrm{S}/(18\ \mu\mathrm{S}) \approx -43.6$ V/V.
- Output capacitance: $C_{out} = C_{gd1} + C_{gd2} + C_{bd1} + C_{bd2} + C_L = 10.11$ pF. Thus $f_{-3\,\mathrm{dB}} = (g_{ds1}+g_{ds2})/(2\pi C_{out}) = 18\ \mu\mathrm{S}/[2\pi(10.11\ \mathrm{pF})] \approx 283$ kHz ($R_{out} = 55.6$ kΩ). The RHP zero $f_z = (g_{m1}+g_{m2})/[2\pi(C_{gd1}+C_{gd2})] \approx 12.5$ GHz is negligible.

## Grading notes

Credit is split between the derivation (about one third) and the two numbers. +2: a correct KCL derivation with the substitutions, $A_v$ = −42.5 to −44.5 V/V, and $f_{-3\,\mathrm{dB}}$ = 280–287 kHz (using $C_L$ alone, 286 kHz, is fine). +1: the numbers right with the derivation only sketched, or a slip in one number. 0: derivation right but both numbers wrong, or the numbers right with no derivation. −2 (asserted as fact): only one transconductance used, $g_{m1} - g_{m2}$, $g_{ds}$ evaluated at a different current, or the bandwidth taken from $1/[(g_{m1}+g_{m2})^{-1}C_L]$.
