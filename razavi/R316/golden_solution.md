# Golden Solution - R316

## Reference answer

Interpret the NFET load $D$ as diode-connected to realize $R_D$. In the balanced differential half circuit, $M_1$ and $M_3$ carry $50\ \mu\mathrm{A}$, while $M_5$ and $D$ carry $100\ \mu\mathrm{A}$. Using $g_m = \sqrt{2\mu C_{ox}(W/L)I_D}$ gives $g_{m1}, g_{m3}, g_{m5}, g_{mD} \approx 1.16,\ 0.277,\ 0.554,\ 1.64\ \mathrm{mS}$, so $R_D \simeq 1/g_{mD} \simeq 610\ \Omega$.

Define the differential input $V_{in,\mathrm{diff}} = V_{G1} - V_{G2} = 2v_1$ and differential output $V_{out,\mathrm{diff}} = V_{out1} - V_{out2} = 2V_{out}$, where $v_1$ and $V_{out}$ (at output node Y) are the left half-circuit input and output voltages. The differential DC gain equals the half-circuit gain: $H(0) = g_{m1}K R_D \simeq +1.41$.

The overlap capacitances are $C_{GD1} = 20.0\ \mathrm{fF}$ and $C_{GD5} = 6.00\ \mathrm{fF}$. The total self-capacitances at mirror node X and output node Y are $C_X = C_{GS3} + C_{GS5} + C_{DB3} + C_{DB1} + C_{GD1} + C_{GD5}$ and $C_Y = C_{DB5} + C_{GS,D} + C_{DB,D} + C_{GD5}$. With a $1.5\ \mu\mathrm{m}$ drain diffusion length estimate and reverse-biased junctions, $C_X \simeq 108.5\ \mathrm{fF}$ and $C_Y \simeq 136.9\ \mathrm{fF}$.

$$
H(s) = \frac{V_{out,\mathrm{diff}}}{V_{in,\mathrm{diff}}} = \frac{V_{out}}{v_1} = \frac{(g_{m1} - sC_{GD1})(g_{m5} - sC_{GD5})}{(g_{m3} + sC_X)(g_{mD} + sC_Y) + sC_{GD5}(g_{m5} - sC_{GD5})}.
$$

- Poles at $s \approx -2.49\times 10^9$ and $-1.23\times 10^{10}\ \mathrm{rad/s}$ (0.40 GHz and 1.96 GHz). Mirror node X sets the dominant pole. Ideal voltage-source drive fixes the input node and leaves no input pole.
- RHP zeros at $s = g_{m1}/C_{GD1} \approx +5.79\times 10^{10}$ and $s = g_{m5}/C_{GD5} \approx +9.23\times 10^{10}\ \mathrm{rad/s}$ (9.22 GHz and 14.7 GHz).

## Grading notes

- +2: Correct transconductances and diode-load resistance, two poles with the proper node assignments and within ±25% of the stated estimate, and at least the RHP zero from $C_{GD5}$ (about 15 GHz). The $C_{GD1}$ zero is additional credit evidence. Accept consistent zero-bias junction estimates (about 0.33 and 1.66 GHz) or other stated geometry and junction-bias estimates with the same topology and sound derivation.
- +1: Correct poles with the zeros omitted, or one pole off from a missing capacitance group.
- 0: Only one pole right, a sound method with large numerical errors, or a nonsaturation $C_{GD}$ partition that moves the zeros substantially.
- -2 (asserted as fact): An input pole under ideal drive, use of $r_O$ in place of the diode-load resistance at X or Y, or a left-half-plane $C_{GD5}$ zero.
