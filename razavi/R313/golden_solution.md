# Golden Solution - R313

## Reference answer

### Common-gate stage

With the gate and body at AC ground, $C_S = C_{GS} + C_{SB}$ and $C_D = C_{GD} + C_{DB}$. The low-frequency gain and two left-half-plane poles are

$$
A_0 = \frac{(g_m + g_{mb})R_D}{1 + (g_m + g_{mb})R_S}, \qquad
s_S = -\frac{g_m + g_{mb} + 1/R_S}{C_S}, \qquad
s_D = -\frac{1}{R_D C_D}.
$$

Because the problem statement does not specify the source/drain diffusion geometry or DC source bias, the numerical examples below assume a standard $1.5\ \mu\mathrm{m}$ rectangular diffusion length ($A = 75\ \mu\mathrm{m}^2$, $P = 103\ \mu\mathrm{m}$) and symmetric gate overlap ($C_{GSO} = C_{GDO}$):

| Model | Low-frequency gain | Source pole frequency | Drain pole frequency |
|---|---:|---:|---:|
| Example $V_{SB}=0$, body effect and reverse-biased drain junction included | $+1.73$ | 9.34 GHz | 1.58 GHz |
| Zero-bias junction approximation and $g_{mb}=0$ | $+1.68$ | 7.79 GHz | 1.28 GHz |

### Comparison with the common-source stage

For the same-device common-source stage (1st-ed. Problem 6.9 / 2nd-ed. Problem 6.3, with $(W/L)_1 = 50/0.5$, $I_{D1} = 1\ \mathrm{mA}$, $R_D = 2\ \mathrm{k\Omega}$, $R_S = 1\ \mathrm{k\Omega}$, evaluated here with $\lambda = 0$), the low-frequency gain is $A_0 = -g_m R_D \simeq -10.4$. Its pole frequencies are about 0.41 GHz and 6.37 GHz with the reverse-biased drain junction capacitance ($C_{DB} \simeq 30.3\ \mathrm{fF}$), or 0.39 GHz and 5.31 GHz with the zero-bias junction capacitance ($C_{DB} \simeq 42.4\ \mathrm{fF}$).

Compared with the common-source stage, source loading by $R_S$ reduces the common-gate low-frequency gain magnitude by roughly a factor of 6 ($+1.73$ or $+1.68$ vs. $-10.4$), whereas eliminating Miller multiplication of $C_{GD}$ (since $C_{GD}$ shunts to the AC-grounded gate) raises the dominant pole frequency by roughly a factor of 3–4 (1.58 or 1.28 GHz vs. 0.41 or 0.39 GHz).

## Grading notes

Credit split: about 70% for the common-gate gain and two poles, and 30% for the comparison with the same-device common-source stage.

+2: for the zero-bias junction and $g_{mb} = 0$ approximation under the standard $1.5\ \mu\mathrm{m}$ diffusion geometry, gain about $+1.68$ (±5%), source and drain pole frequencies about 7.8 GHz and 1.28 GHz (±10%, clearly labelled in Hz or rad/s). A self-consistent calculation including $g_{mb}$, reverse-biased junctions, or another explicitly stated reasonable diffusion geometry (since diffusion length is not given in the problem statement) also earns full credit. The comparison should give the common-source gain of about $-10.4$ (about six times greater in magnitude) and the lower dominant pole (about 0.4–0.5 GHz, method dependent), explained by the Miller effect.

+1: correct common-gate results with a qualitative-only comparison, one capacitance slightly off, or the stated approximation $g_m/C_S$ (about 6.5 GHz) for the source pole with $1/R_S$ neglected. 0: correct common-gate gain but wrong poles—for example reporting about 11.7 GHz and 4 GHz by omitting the junction capacitances altogether despite CJ and CJSW being provided in Table 2.1 (leaving $C_{SB}, C_{DB}$ symbolic due to unspecified geometry is not penalized here)—or omitting the comparison entirely. −2 (asserted as fact): using $R_S$ alone for the source pole, giving $g_m R_D$ for the common-gate gain, applying Miller multiplication in the common-gate stage, or claiming the common-gate bandwidth is lower than the common-source bandwidth.
