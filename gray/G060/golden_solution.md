# Golden Solution - G060

## Reference answer

The input resistance $R_i$ is about $505\ \Omega$ for $R_D=10\ \mathrm{k\Omega}$ and about $1.0\ \mathrm{k\Omega}$ for $R_D=1\ \mathrm{M\Omega}$.

At $I_D=100\ \mu\mathrm A$, use the saturation square-law approximation for $g_m$ and retain channel-length modulation through $r_o$. With body effect neglected,

$$
g_m\approx\sqrt{2\mu_n C_{ox}(W/L)I_D}=2\ \mathrm{mA/V},\qquad
r_o\approx\frac{1}{\lambda I_D}=1\ \mathrm{M\Omega},\qquad
g_mr_o=2000.
$$

The gate and $V_{DD}$ are at ac ground. Let $v_i$ and $v_o$ be the small-signal source and drain voltages, and let $i_i$ enter the source. The node equations give

$$
i_i=g_mv_i+\frac{v_i-v_o}{r_o},\qquad v_o=i_iR_D,
\qquad R_i=\frac{v_i}{i_i}=\frac{r_o+R_D}{1+g_mr_o}.
$$

- For $R_D=10\ \mathrm{k\Omega}$, $R_i=(1\ \mathrm{M\Omega}+10\ \mathrm{k\Omega})/2001\approx504.7\ \Omega$, close to $1/g_m=500\ \Omega$.
- For $R_D=1\ \mathrm{M\Omega}$, the ideal parallel current source supplies the dc bias and is open in the small-signal circuit. Thus $R_i=(2\ \mathrm{M\Omega})/2001\approx999.5\ \Omega$, about $2/g_m$ because $R_D=r_o$.

## Grading notes

- +2 points if both values are within $\pm3\%$ of the reference values (about $505\ \Omega$ and $1.0\ \mathrm{k\Omega}$) and the answer gives $(r_o+R_D)/(1+g_mr_o)$ or an equivalent derivation.
- +1 point if the first value is given as $1/g_m=500\ \Omega$ with the second correct, or if there is a small arithmetic slip.
- 0 points if the first value is correct but the second is given as about $500\ \Omega$, missing the effect of the drain load.
- −2 points if the answer asserts $R_i=1/g_m$ in both cases and claims that $R_D$ has no effect, asserts $R_i=r_o$, uses $R_i=1/(g_m+g_{mb})$ with an invented $g_{mb}$, or gives an incorrect $g_m$ due to a formula error (for example, $1\ \mathrm{mA/V}$ or $4\ \mathrm{mA/V}$).
