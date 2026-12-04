# Golden Solution - R241

## Reference answer

$V_{out}-V_F\approx-18.5\ \mathrm{mV}$ using the usual saturation-model estimates of $g_m$ and $r_O$.

- Let $\delta=|V_{TH4}|-|V_{TH3}|=1\ \mathrm{mV}$. Equating the right-minus-left NMOS and PMOS branch current differences gives
  $$\frac{V_{out}-V_F}{r_{O2}}=-g_{m4}\delta-\frac{V_{out}-V_F}{r_{O4}}.$$
- At $I_D=I_{D5}/2=0.25\ \mathrm{mA}$, $g_{m4}\approx\sqrt{2\mu_p C_{ox}(W/L)I_D}=1.39\ \mathrm{mS}$ and $r_{Oj}\approx1/(\lambda_j I_D)$ gives $40\ \mathrm{k}\Omega$ for $M_2$ and $20\ \mathrm{k}\Omega$ for $M_4$. Thus $V_{out}-V_F=-g_{m4}(r_{O2}\|r_{O4})\delta$.

## Grading notes

- +2: $V_{out}$ is 15–27 mV below $V_F$, obtained from $g_{m4}(r_{O2}\|r_{O4})\delta$ or the equivalent input-referred error $g_{m4}\delta/g_{m1}$ times the gain $g_{m1}(r_{O2}\|r_{O4})$.
- +1: Correct magnitude with wrong or missing sign, or an error of up to a factor of 1.5 due to the output resistance estimate.
- 0: Correct mechanism but using $r_{O4}$ alone for output resistance, or a larger numerical error.
- -2 (if asserted as fact): A deviation of only 1 mV, zero deviation, or hundreds of mV from one device's $g_mr_O$ with the wrong $\lambda$.
