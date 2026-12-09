# Golden Solution - R151

## Reference answer

For differential excitation, $P$ is an AC ground. The gain magnitude is $|A_v|=g_{m1}/(1/R_D+g_{ds1})$. It starts at zero and rises as the input pair moves through triode toward saturation. The exact curve depends on $R_D$.

From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $\mu_n C_{ox}=\mu_n\varepsilon_{ox}/t_{ox}\approx134\ \mu\mathrm{A/V^2}$, so $\beta=\mu_n C_{ox}(W/L)=13.4\ \mathrm{mA/V^2}$. Under standard NMOS bulk grounding, the leading-order square-law result is
$$
I_D=\frac{\beta}{4}(V_b-V_{TH0})^2\approx0.302\ \mathrm{mA},\qquad
g_{m1}=\sqrt{2\beta I_D}\approx2.84\ \mathrm{mS}.
$$
Here $I_D=I_{D1}=I_{D2}$ and the tail current is $2I_D$. Body effect gives $V_P\approx0.318\ \mathrm{V}$ and $V_{TH1}\approx0.770\ \mathrm{V}$. The saturation knee is approximately $V_{in,CM}-V_{TH1}+R_DI_D\approx0.530\ \mathrm{V}+(0.302\ \mathrm{mA})R_D$. The leading-order plateau is $g_{m1}R_D$ where the knee lies within the sweep.

For the given $\lambda$, finite $g_{ds1}$ lowers the gain relative to $g_{m1}R_D$ at the same bias. The bias and $g_{m1}$ also vary with $V_{DD}$. The example shows a gently rising saturation segment for $R_D=2\ \mathrm{k}\Omega$ and an input pair that remains in triode for $R_D=10\ \mathrm{k}\Omega$.

![Differential gain magnitude versus supply voltage for two example loads](/q/R151/solution-gain.svg)

## Grading notes

- +2 for zero gain at the origin, small initial gain in triode, a steep rise toward the knee, and an approximately flat saturation segment where reached. Give $g_mR_D\approx(2.8\ \mathrm{mS})R_D$ (within ±5%) or the finite-output-resistance expression $g_m(R_D\parallel r_o)$. Give the leading-order knee $V_{in,CM}-V_{TH1}+R_DI_D\approx0.53\ \mathrm{V}+(0.30\ \mathrm{mA})R_D$ and a tail current of about 0.6 mA. Accept a consistent solution with nonzero $\lambda$.
- +1 for an otherwise correct answer that neglects body effect (knee $0.60\ \mathrm{V}+(0.30\ \mathrm{mA})R_D$), or omits the $R_DI_D$ term in the knee.
- 0 for only the plateau value, or only a qualitative shape without the plateau expression.
- −2 for asserting indefinite gain growth in place of the saturation segment, a high-supply fall attributed to entering triode, a supply threshold at $V_{TH}$ followed immediately by saturation, or a formula error in the tail current or $g_m$.
