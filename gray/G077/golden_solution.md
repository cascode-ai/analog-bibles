# Golden Solution - G077

## Reference answer

Let $a_i=W_i/L_{\text{eff},i}$ denote the effective aspect ratio of $M_i$, let $a=W/L_{\text{eff}}$ be its nominal value, and define the signed pair mismatch as $\delta=(a_1-a_2)/a$. The worst case has $|\delta|=0.02$.

The equal loads give zero differential output when the branch currents are equal. With the ideal tail source, each branch then carries $I_D=I_{\text{TAIL}}/2=25\ \mu\mathrm A$. From the given saturation square law, the nominal overdrive is

$$
L_{\text{eff}}=L-2L_d-X_d=0.82\ \mu\mathrm m,\qquad
a=\frac{10}{0.82}\approx12.20,
$$

$$
V_{ov}=V_{GS}-V_t=\sqrt{\frac{2I_D}{k'_n a}}
=\sqrt{\frac{2(25\ \mu\mathrm A)}{(194\ \mu\mathrm{A/V^2})(12.20)}}
\approx0.1454\ \mathrm V.
$$

The common source makes the required differential input $V_{OS}=V_{i1}-V_{i2}=V_{GS1}-V_{GS2}$. With identical thresholds, the equal-current square-law solution gives $V_{OS}\approx -V_{ov}\delta/2$ to first order. Thus

$$
|V_{OS}|\approx\frac{V_{ov}}{2}|\delta|
=\frac{0.1454\ \mathrm V}{2}(0.02)\approx1.45\ \mathrm{mV}.
$$

## Grading notes

- +2 points for 1.4–1.5 mV using $L_{\text{eff}}=0.82\ \mu\mathrm m$ and either the first-order relation or the exact $V_{GS}$ difference.
- +1 point for 1.6 mV from using the drawn $L=1\ \mu\mathrm m$ as the effective length with otherwise correct reasoning, or for a small slip.
- 0 points for the correct relation with a numerical error greater than 10% due to an arithmetic slip.
- −2 points if the answer asserts any of the following as correct. It uses $|V_{OS}|=V_{ov}(0.02)\approx2.9\ \mathrm{mV}$, omitting the factor of $1/2$. It uses the bipolar relation $|V_{OS}|=V_T(0.02)$, where $V_T$ is the thermal voltage. Or it claims that the offset depends on $R_{\text{TAIL}}$ under the stated conditions.
