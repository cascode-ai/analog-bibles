# Golden Solution - A240

## Reference answer

With small-signal mirror current gain $B = \dfrac{g_{m3}}{g_{m2}} = \dfrac{(W/L)_3}{(W/L)_2} = 100$:

$$\frac{v_{out}}{v_{in}} = \frac{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}{1 + g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L} = \frac{(1+B)g_{m1}R_L}{1 + (1+B)g_{m1}R_L} = \frac{101\,g_{m1}R_L}{1 + 101\,g_{m1}R_L},$$

$$R_{out} = \frac{1}{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)} = \frac{1}{(1+B)g_{m1}} = \frac{1}{101\,g_{m1}}\quad\text{(not including }R_L\text{)}.$$

Numerically: $A_v \approx 0.70\ \mathrm{V/V}$ ($0.702\ \mathrm{V/V}$) and $R_{out} \approx 21\ \Omega$ ($21.2\ \Omega$; or $R_{out}\parallel R_L \approx 15\ \Omega$, $14.9\ \Omega$ including $R_L$).

- Small-signal model (ignoring $r_{ds}$ and bulk effects): M1's drain-to-source current is $i_{d1} = g_{m1}(v_{in}-v_{out})$. Diode-connected M2 sets $v_{sg2} = i_{d1}/g_{m2}$, so M3 injects $i_{d3} = g_{m3}v_{sg2} = (g_{m3}/g_{m2})i_{d1} = B i_{d1}$ into the output node. With an ideal 1-mA sink (zero ac current), KCL at the output gives $(1+B)g_{m1}(v_{in}-v_{out}) = v_{out}/R_L$.
- Local negative feedback multiplies the follower's effective transconductance by $1+g_{m3}/g_{m2} = 1+B = 101$, reducing $R_{out}$ (looking back into the circuit, excluding $R_L$) to $1/[(1+B)g_{m1}]$.
- DC bias ($V_{out,\mathrm{dc}} = 0\ \mathrm{V}$, so no dc current in $R_L$): the 1-mA sink carries $I_{D1} + I_{D3} = (1+B)I_{D1}$, so $I_{D1} = I_{D2} = 1\ \mathrm{mA}/101 = 9.901\ \mu\mathrm{A}$ and $I_{D3} = 0.9901\ \mathrm{mA}$. All three devices operate in saturation ($V_{OV1} = 0.0424\ \mathrm{V} < V_{DS1} = 1.671\ \mathrm{V}$; M2 diode-connected; $V_{OV3} = 0.629\ \mathrm{V} < V_{SD3} = 3.0\ \mathrm{V}$).
- Numerical evaluation (retaining unrounded intermediates): $g_{m1} = \sqrt{2(110\ \mu\mathrm{A/V^2})(100)(9.901\ \mu\mathrm{A})} = 466.7\ \mu\mathrm{S}$ $\rightarrow$ $(1+B)g_{m1} = 47.14\ \mathrm{mS}$ $\rightarrow$ $R_{out} = 21.2\ \Omega$; $(1+B)g_{m1}R_L = 2.357$ $\rightarrow$ $A_v = 2.357/3.357 = 0.702\ \mathrm{V/V}$.

## Grading notes

+2: correct algebraic expressions with the $(1+g_{m3}/g_{m2}) = (1+B) = 101$ factor (in terms of $g_{m1}, g_{m2}, g_{m3}, R_L$ or simplified via $B = 100$ to $101\,g_{m1}$ and $R_L$), $I_{D1} = 1\ \mathrm{mA}/101 \approx 9.90\ \mu\mathrm{A}$, $A_v \approx 0.70\ \mathrm{V/V}$ ($0.68\text{–}0.72$), and $R_{out} \approx 21.2\ \Omega$ ($20.5\text{–}22\ \Omega$; or $R_{out}\parallel R_L \approx 14.9\ \Omega$, $14.5\text{–}15.5\ \Omega$, if explicitly stated to include $R_L$). +1: correct small-signal approach with $I_{D1}$ taken as $1\ \mathrm{mA}/100 = 10\ \mu\mathrm{A}$ (neglecting M1's branch in the bias KCL), $B = 100$ used instead of $1+B = 101$, or another minor arithmetic/rounding slip; or correct numerical values with missing/incomplete algebraic expressions. 0: correct expressions and reasoning but M1 biased at the full 1 mA (giving $R_{out} \approx 2.1\ \Omega$ and $A_v \approx 0.96\ \mathrm{V/V}$); or only one of the algebraic/numerical parts correct. −2 (asserted as fact): current mirror ignored ($R_{out} = 1/g_{m1}$, giving $\approx 2.1\ \mathrm{k\Omega}$ at $9.9\ \mu\mathrm{A}$ or $\approx 213\ \Omega$ at 1 mA), mirror ratio inverted ($1/100$), wrong feedback polarity giving negative $R_{out}$, or voltage gain above $1\ \mathrm{V/V}$.
