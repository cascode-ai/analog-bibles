# Golden Solution - R310

## Reference answer

Let X be the drain of $M_1$ and source of $M_2$. Set $g_T=g_{m2}+g_{mb2}$ and let $R_L$ be the small-signal output resistance of $I_1$. With the gate and body of $M_2$ at AC ground, a source test current $I_X$ flows into the drain load, so $V_{out}=I_XZ_L$ and $-I_X=-g_TV_X+(V_{out}-V_X)/r_{O2}$. The source impedance is

$$
Z_X=\frac{r_{O2}+Z_L}{1+g_T r_{O2}},\qquad
Z_L=\frac{R_L}{1+sR_LC_L}.
$$

At low frequency $Z_L\approx R_L$, so $Z_X$ can be large. With a sufficiently large $C_L$, the band where $C_{GD1}$ affects the input satisfies $|Z_L(j\omega)|\ll r_{O2}$. A sufficient condition is $\omega C_L r_{O2}\gg1$. If $g_T r_{O2}\gg1$, then $Z_X\approx1/g_T$.

The capacitor sees the gain $A_X=V_X/V_{G1}$. To first order in the capacitor loading, $A_X\approx-g_{m1}(r_{O1}\parallel Z_X)\approx-g_{m1}/g_T$ when $r_{O1}\gg1/g_T$. Its input admittance is $sC_{GD1}(1-A_X)$, giving

$$
1-A_X\approx 1+\frac{g_{m1}}{g_{m2}+g_{mb2}}.
$$

The larger DC factor acts at low frequencies where the factor $s$ makes the capacitor admittance small.

## Grading notes

- +2 for linking the source impedance of $M_2$ to its drain load, showing that $C_L$ makes that load small at the frequencies where $C_{GD1}$ matters, and applying the resulting $Z_X\approx1/(g_{m2}+g_{mb2})$ to the local Miller factor. Explain why the larger low-frequency factor does little at the input.
- +1 for identifying that the output is effectively AC-grounded and giving the corresponding source impedance, with the frequency-scale argument or the impedance expression missing.
- 0 for saying that $C_L$ reduces gain without linking the change to the impedance at X.
- −2 for claiming that $C_L$ leaves a large factor in the relevant band, multiplying by the overall stage gain, or assuming $Z_X=1/g_{m2}$ for every drain load.
