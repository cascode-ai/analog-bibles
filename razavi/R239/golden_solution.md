# Golden Solution - R239

## Reference answer

For $v_{in}=v_{G1}-v_{G2}$ and $I_D\approx I_1=I_{SS}/2=0.25$ mA, the matched-pair small-signal estimate is

$$
A_v=\frac{g_{m1}}{2}\left[(2r_{O2})\|r_{O4}\right]
\approx (1.294\ \mathrm{mS})(16.0\ \mathrm{k}\Omega)=+20.7\ \mathrm{V/V}.
$$

The ideal bias source keeps the PMOS gate at AC ground. The short-circuit transconductance is $g_{m1}/2$, and the NMOS output path has resistance $2r_{O2}$. Using $g_m\approx\sqrt{2\mu_n C_{ox}(W/L) I_D}$ and $r_O\approx1/(\lambda I_D)$ gives $g_{m1}\approx2.59$ mS, $r_{O2}\approx40$ kΩ and $r_{O4}\approx20$ kΩ.

## Grading notes

- +2: $|A_v|$ = 19.5–22 with the structure $(g_{m1}/2)[(2r_{O2})\|r_{O4}]$ (or an equivalent exact derivation). Sign conventions are not graded.
- +1: correct expression with a numerical slip, or $R_{out}$ approximated as $r_{O4}$ (giving 25.9) with the approximation stated.
- 0: $G_m = g_m/2$ right but $R_{out}$ taken as $r_{O2}\|r_{O4}$ (≈ 17) without justification.
- -2 (asserted as fact): the five-transistor-OTA result $g_{m1}(r_{O2}\|r_{O4}) \approx 34.5$ (the mirror here does not copy $M_1$'s signal current), $g_{m1}r_{O2}$ ≈ 104, or λ values swapped between NMOS and PMOS.
