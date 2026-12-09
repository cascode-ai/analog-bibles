# Golden Solution - R215

## Reference answer

Use the saturation square-law model with $\lambda=\gamma=0$ for $M_1$–$M_6$, retaining the given tail resistance $R_{SS}$. Let $I_0=I_{D1}-|I_{D5,\mathrm{nom}}|=0.2I_{D1}$ and let $V_{ov5}=|V_{GS5}-V_{TH5}|$ be the nominal overdrive. To first order in the threshold mismatch,
$$
\mathrm{CMRR}\approx(1+2g_{m1}R_{SS})\frac{2I_0}{g_{m5}|\Delta V|}
=(1+2g_{m1}R_{SS})\frac{V_{ov5}}{4|\Delta V|}.
$$

- The threshold mismatch changes the difference of the PMOS source currents by magnitude $g_{m5}|\Delta V|$. The diode currents absorb the opposite difference, giving a fractional load-resistance mismatch of $g_{m5}|\Delta V|/(2I_0)$.
- Common-mode branch current is attenuated by $1+2g_{m1}R_{SS}$. The unequal diode resistances convert that current into differential voltage. For the current split shown in Fig. 4.39(a), $g_{m5}=2|I_{D5,\mathrm{nom}}|/V_{ov5}$ and $I_0=|I_{D5,\mathrm{nom}}|/4$.

## Grading notes

- +2: Explains the path from $M_5/M_6$ threshold mismatch through the DC diode-current difference $g_{m5}|\Delta V|$ to unequal $1/g_{m3}$ and $1/g_{m4}$. Gives the stated CMRR or an equivalent form, such as $(1+2g_{m1}R_{SS})g_{m3}/|\Delta g_{m3}|$ with $|\Delta g_{m3}|=g_{m5}|\Delta V|/|V_{GS3}-V_{TH3}|$ to first order.
- +1: Correct mechanism and structure with a factor-of-two slip.
- 0: Correct structure for common-mode conversion through load mismatch and tail degeneration, with the load mismatch left unrelated to $\Delta V$.
- -2 if asserted as fact: Claims infinite CMRR because the PMOS sources are ideal, attributes the effect to input-pair $g_m$ mismatch, or uses $|\Delta I|/|I_{D5}|$ for the load mismatch.
