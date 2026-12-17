# Golden Solution - A035

## Reference answer

$v_{out} \approx 1.2271\ \mathrm{V}$ (with $R_1 \approx 10.373\ \mathrm{k\Omega}$), about $22.9\ \mathrm{mV}$ below the $1.25\ \mathrm{V}$ output of an ideal $10\ \mathrm{k\Omega} / 10\ \mathrm{k\Omega}$ divider.

- Unloaded divider from Fig. P2.4-5 ($R_1$ from $v_{in}$ to $v_{out}$, $R_2$ from $v_{out}$ to reference ground) with $K = 20{,}000\ \mathrm{ppm/V} = 0.02\ \mathrm{V^{-1}}$: $v_{out}(R_1 + R_2) = v_{in}R_2$.
- Since $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$ and $R_1 = R_{nom}[1 + \tfrac{K}{2}(v_{in} + v_{out})]$, dividing by $R_{nom}$ yields $\dfrac{K}{2}v_{out}^2 + \left(2 + \dfrac{K}{2}v_{in}\right)v_{out} - v_{in} = 0$, i.e. $0.01\,v_{out}^2 + 2.025\,v_{out} - 2.5 = 0 \;\Rightarrow\; v_{out} = \dfrac{-2.025 + \sqrt{2.025^2 + 0.1}}{0.02} = \dfrac{-2.025 + \sqrt{4.200625}}{0.02} \approx 1.2271\ \mathrm{V}$ (physical root $0 < v_{out} < v_{in}$).
- Check: $R_1 = 10\ \mathrm{k\Omega}[1 + 0.01(2.5 + 1.2271)] = 10.373\ \mathrm{k\Omega}$, giving $v_{out} = 2.5 \times 10 / (10.373 + 10) = 1.2271\ \mathrm{V}$ (one fixed-point iteration from $1.25\ \mathrm{V}$ already gives $1.2270\ \mathrm{V}$).

## Grading notes

+2: $v_{out} = 1.226\text{–}1.228\ \mathrm{V}$ with $R_1 \approx 10.37\ \mathrm{k\Omega}$, from the self-consistent divider equation (quadratic or iteration). +1: correct method with a small slip (result within $\pm 0.005\ \mathrm{V}$), or $R_1$ evaluated with $v_{out}$ left out of the average (average voltage $1.25\ \mathrm{V}$, giving $\approx 1.2346\ \mathrm{V}$). 0: the right equation set up but not solved, or the voltage coefficient applied with the wrong sign ($\approx 1.274\ \mathrm{V}$) while the method is otherwise right. −2 (asserted as fact): $K$ misread by orders of magnitude (e.g. $20{,}000\ \mathrm{ppm/V}$ taken as $20\ \mathrm{V^{-1}}$, or as $200\ \mathrm{ppm/V}$ so that the effect is called negligible), or $v_{out} = 1.25\ \mathrm{V}$ claimed exact with the coefficient ignored.
