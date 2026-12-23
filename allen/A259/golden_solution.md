# Golden Solution - A259

## Reference answer

$R_z = 1/g_{mII} = 2\ \mathrm{k\Omega}$ (zero moved to infinity, $z_1 \to \infty$). Poles (approximate expressions; exact roots of the cubic denominator in brackets, with $p_4$ following Allen & Holberg's numbering that reserves $p_3$ for the omitted first-stage mirror pole):

- $p_1 \approx \dfrac{-1}{g_{mII}R_{II}R_IC_c} = \dfrac{-1}{(500\ \mu\mathrm S)(100\ \mathrm{k\Omega})(150\ \mathrm{k\Omega})(30\ \mathrm{pF})} = -4.44\times10^3\ \mathrm{rad/s}$ [$-1/b = -4.29\times10^3\ \mathrm{rad/s}$; exact $-4.29\times10^3\ \mathrm{rad/s}$].
- $p_2 \approx -g_{mII}/C_{II} = -100\times10^6\ \mathrm{rad/s}$; fuller form $-g_{mII}C_c/(C_IC_{II} + C_cC_I + C_cC_{II}) = -81.1\times10^6\ \mathrm{rad/s}$ [$-b/c = -82.9\times10^6\ \mathrm{rad/s}$; exact $-98.3\times10^6\ \mathrm{rad/s}$].
- $p_4 \approx -1/(R_zC_I) = -500\times10^6\ \mathrm{rad/s}$; fuller form $-(C_IC_{II} + C_cC_I + C_cC_{II})/(R_zC_IC_{II}C_c) = -617\times10^6\ \mathrm{rad/s}$ [$-c/d = -625\times10^6\ \mathrm{rad/s}$; exact $-527\times10^6\ \mathrm{rad/s}$].

Derivation: KCL at $V_I$ and $V_{\mathrm{out}}$ yields $V_{\mathrm{out}}/V_{\mathrm{in}} = g_{mI}g_{mII}R_IR_{II}[1 - s\,C_c(1/g_{mII} - R_z)]/(1 + bs + cs^2 + ds^3)$, whose $s$ term in the numerator vanishes for $R_z = 1/g_{mII}$. The denominator coefficients are $b = (C_{II}+C_c)R_{II} + (C_I+C_c)R_I + g_{mII}R_IR_{II}C_c + R_zC_c = 2.332\times10^{-4}\ \mathrm s$, $c = R_IR_{II}(C_IC_{II} + C_cC_I + C_cC_{II}) + R_zC_c(R_IC_I + R_{II}C_{II}) = 2.814\times10^{-12}\ \mathrm{s^2}$, and $d = R_IR_{II}R_zC_IC_{II}C_c = 4.5\times10^{-21}\ \mathrm{s^3}$. For widely spaced roots, $p_1 \approx -1/b$, $p_2 \approx -b/c$, and $p_4 \approx -c/d$, which reduce to the simplified formulas above when $g_{mII}R_I, g_{mII}R_{II} \gg 1$, $R_z \ll R_I, R_{II}$, and $C_I \ll C_c, C_{II}$.

## Grading notes

+2: $R_z = 2\ \mathrm{k\Omega}$, zero at infinity, and the three poles near $-4.3\times10^3$ to $-4.4\times10^3\ \mathrm{rad/s}$, $-0.8\times10^8$ to $-1.0\times10^8\ \mathrm{rad/s}$, and $-5.0\times10^8$ to $-6.3\times10^8\ \mathrm{rad/s}$ (exact roots, standard textbook approximations $-g_{mII}/C_{II}$ and $-1/(R_zC_I)$, or the widely-spaced-root ratios $-b/c$ and $-c/d$ / fuller capacitance forms are all fine; labeling the third pole $p_3$ instead of $p_4$ is equally acceptable). +1: $R_z$ and two of the poles right (with zero at infinity). 0: $R_z$ right, poles largely wrong or missing. −2 (asserted as fact): $R_z = 0$ or $R_z = (C_c + C_{II})/(g_{mII}C_c)$ for this case, a finite remaining zero claimed, or poles given in Hz as if rad/s with a $2\pi$ error presented as the result (e.g. $p_1 = -4444\ \mathrm{Hz}$).
