# Golden Solution - A215

## Reference answer

$R_{out} = \dfrac{1}{g_{m1}+g_{ds1}} \approx 475\ \Omega$ ($\approx 1/g_{m1} \approx 477\ \Omega$; $\approx 453\ \Omega$ including the 10-kΩ load resistor in parallel).

- At $v_{OUT} = 0$ V, the 10-kΩ resistor carries zero dc current and the 50-pF capacitor is an open circuit at dc (and in low-frequency small-signal analysis), so M1 carries the 200-µA sink current with $V_{DS1} = +2.5$ V (saturated, $V_{OV1} \approx 0.19$ V, $v_{IN} = V_{GS1} \approx 0.89$ V $\in [-2.5, +2.5]$ V).
- With the standard first-order square-law expressions ($\lambda V_{DS1} \ll 1$ omitted in $I_{D1}$ and $g_{m1}$): $g_{m1} = \sqrt{2K'_N(W/L)I_{D1}} = \sqrt{2\cdot 110\ \mu\mathrm{A/V^2}\cdot 100\cdot 200\ \mu\mathrm A} \approx 2.098$ mS ($1/g_{m1} \approx 477\ \Omega$) and $g_{ds1} = \lambda I_{D1} = 8.0\ \mu$S, giving $R_{out} = 1/(g_{m1}+g_{ds1}) \approx 475\ \Omega$; with $R_L = 10$ kΩ in parallel, $R_{out} = 1/(g_{m1}+g_{ds1}+1/R_L) \approx 453\ \Omega$ ($\approx 455\ \Omega$ if $g_{ds1}$ is neglected).
- If the channel-length modulation factor $(1+\lambda V_{DS1}) = 1.10$ is kept in the bias equation ($V_{OV1} = 2/11\ \mathrm V \approx 0.182$ V), $g_{m1} = \sqrt{2K'_N(W/L)I_{D1}(1+\lambda V_{DS1})} = 2.200$ mS and $g_{ds1} = \lambda I_{D1}/(1+\lambda V_{DS1}) \approx 7.27\ \mu$S, giving $R_{out} \approx 453\ \Omega$ ($\approx 455\ \Omega$ for $1/g_{m1}$) without $R_L$, or $\approx 433\ \Omega$ ($\approx 435\ \Omega$ without $g_{ds1}$) including $R_L$; this is equally correct.

## Grading notes

+2: 470–480 Ω looking into the amplifier output (or 450–460 Ω with $R_L = 10$ kΩ explicitly included) under the standard first-order formula $g_{m1} = \sqrt{2K'_N(W/L)I_{D1}}$, or 450–458 Ω without $R_L$ (430–438 Ω with $R_L$ explicitly included) if the $(1+\lambda V_{DS1}) = 1.10$ factor is retained in the bias ($g_{m1} = 2.20$ mS); omitting $g_{ds1}$ is fine in either model. +1: correct source-follower method ($R_{out} \approx 1/g_{m1}$ at $I_{D1} = 200\ \mu$A) with a minor arithmetic or rounding slip. 0: correct small-signal expression ($1/(g_{m1}+g_{ds1})$ or $1/g_{m1}$, with or without $R_L$) without evaluating a numerical value, or correct expression with a clear non-conceptual computation slip (e.g., missing the factor of 2 in $g_{m1}$). −2 (asserted as fact): values in the kΩ range (e.g., 4.3 kΩ or $r_{ds1} \parallel R_L \approx 9.3$ kΩ), treating the stage as a common-source output with $R_{out} = r_{ds1}$, or using the p-channel parameters ($K'_P = 50\ \mu\mathrm{A/V^2}$ giving $\approx 707\ \Omega$).
