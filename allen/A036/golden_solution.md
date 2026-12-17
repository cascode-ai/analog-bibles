# Golden Solution - A036

## Reference answer

$v_{out} \approx 1.2498\ \mathrm{V}$ ($1.24977\ \mathrm{V}$), with $R_1 \approx 10.0037\ \mathrm{k\Omega} \approx 10.004\ \mathrm{k\Omega}$: only $0.234\ \mathrm{mV}$ below the ideal $1.25\ \mathrm{V}$ divider output (about $100$ times smaller error than the $22.9\ \mathrm{mV}$ shift of a $20{,}000\ \mathrm{ppm/V}$ n-well resistor in Problem 2.4-5).

- Unloaded divider from Fig. P2.4-5 ($R_1$ from $v_{in}$ to $v_{out}$, $R_2$ from $v_{out}$ to reference ground) with $K = 200\ \mathrm{ppm/V} = 2\times10^{-4}\ \mathrm{V^{-1}}$ and $R_{nom} = R_2 = 10\ \mathrm{k\Omega}$: $\dfrac{K}{2}v_{out}^2 + \left(2 + \dfrac{K}{2}v_{in}\right)v_{out} - v_{in} = 0$.
- Substituting $v_{in} = 2.5\ \mathrm{V}$ and $K/2 = 10^{-4}\ \mathrm{V^{-1}}$ gives $10^{-4}v_{out}^2 + 2.00025\,v_{out} - 2.5 = 0 \;\Rightarrow\; v_{out} = \dfrac{5}{2.00025 + \sqrt{2.00025^2 + 10^{-3}}} = 1.24977\ \mathrm{V} \approx 1.2498\ \mathrm{V}$.
- Check: $R_1 = 10\ \mathrm{k\Omega}[1 + 10^{-4}(2.5 + 1.24977)] = 10.00375\ \mathrm{k\Omega}$, and $v_{out} = 2.5 \times 10 / 20.00375 = 1.24977\ \mathrm{V}$.

## Grading notes

+2: $v_{out} = 1.2497\text{–}1.2499\ \mathrm{V}$ (or $1.2498\ \mathrm{V}$), with $R_1 \approx 10.004\ \mathrm{k\Omega}$, i.e. a deviation of $\approx 0.2\ \mathrm{mV}$ from $1.25\ \mathrm{V}$. +1: method right and the conclusion "$\approx 1.25\ \mathrm{V}$, error $\approx 0.02\%$" stated without the exact value, or a slip that keeps the result within $1.2495\text{–}1.2500\ \mathrm{V}$. 0: correct equation not solved, or the coefficient applied with the wrong sign ($1.25023\ \mathrm{V}$) with otherwise correct work. −2 (asserted as fact): a deviation of the same size as for the $20{,}000\ \mathrm{ppm/V}$ resistor ($\approx 1.227\ \mathrm{V}$), a value below $1.249\ \mathrm{V}$, or $200\ \mathrm{ppm/V}$ treated as $2\%/\mathrm{V}$.
