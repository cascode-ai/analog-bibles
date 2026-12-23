# Golden Solution - G280

## Reference answer

$T = a_v = 1000$, $v_o/v_i = a_v/(1+a_v) = 0.9990$, $R_{in} = R_i(1+a_v) = 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$ (all independent of $\beta_0$), and
$$R_{out} = \frac{R_o + \beta_0/g_m}{(\beta_0+1)(1+a_v)} = \frac{10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0}{1001(\beta_0+1)} \approx 0.150\ \Omega \quad (\beta_0 = 100).$$

- $g_m = I_C/V_T = 0.5\ \mathrm{mA}/26\ \mathrm{mV} = (1/52)\ \mathrm{S} \approx 19.23\ \mathrm{mS}$ ($1/g_m = 52\ \Omega$), $r_\pi = \beta_0/g_m = (52\ \Omega)\beta_0$ ($5.2\ \mathrm{k\Omega}$ for $\beta_0 = 100$).
- Series–shunt feedback network (wire from $v_o$ to the inverting input): $f = h_{12f} = 1$, $h_{11f} = 0$, $h_{22f} = 0$ (no loading; forward transmission $|h_{21f}| = 1 \ll |h_{21a}| = a_v R_i/r_{oa} \approx 6.64\times 10^6$ is negligible).
- Basic amplifier: with $h_{22f} = 0$, $r_o = \infty$, and an ideal bias current source at the emitter, the small-signal emitter and base currents are zero, so no drop occurs across $R_o$ and the emitter follower has voltage gain $1$. Thus $a = a_v = 1000$ and $T = af = a_v = 1000$, independent of $\beta_0$.
- Closed-loop gain: $A = v_o/v_i = a/(1+T) = 1000/1001 = 0.99900 \approx 0.9990$ (independent of $\beta_0$).
- Input resistance: $r_{ia} = R_i + h_{11f} = R_i = 1\ \mathrm{M\Omega}$, so $R_{in} = R_i(1+T) = (1\ \mathrm{M\Omega})(1001) = 1001\ \mathrm{M\Omega} = 1.001\ \mathrm{G\Omega} \approx 1.00\ \mathrm{G\Omega}$ (independent of $\beta_0$).
- Output resistance: basic-amplifier output resistance $r_{oa} = (R_o + r_\pi)/(\beta_0+1) = [10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0]/(\beta_0+1) = 150.495\ \Omega \approx 150.5\ \Omega$ for $\beta_0 = 100$; shunt sampling gives $R_{out} = r_{oa}/(1+T) = 150.495\ \Omega/1001 = 0.1503\ \Omega \approx 0.150\ \Omega$.

## Grading notes

Four quantities ($T$, $v_o/v_i$, $R_{in}$, $R_{out}$). +2: two-port feedback analysis giving $T = a_v = 1000$, $v_o/v_i = 0.9990$ (accept $0.999$), $R_{in} = 1001\ \mathrm{M\Omega} \approx 1.00\ \mathrm{G\Omega}$ (accept $1.0\ \mathrm{G\Omega}$), and $R_{out}$ expressed in terms of $\beta_0$ equivalent to $(R_o + \beta_0/g_m)/[(\beta_0+1)(1+a_v)]$ (or $[10\ \mathrm{k\Omega} + (52\ \Omega)\beta_0]/[1001(\beta_0+1)]$) and evaluated at $\beta_0 = 100$ as $0.150\ \Omega$ (accept $0.15\ \Omega$), noting that $T$, $v_o/v_i$, and $R_{in}$ are independent of $\beta_0$. +1: valid two-port setup with one quantity off by a minor arithmetic slip, or all four $\beta_0 = 100$ numerical values correct while omitting the general $\beta_0$-dependent expression for $R_{out}$, or evaluating $R_{out}$ correctly only at a different stated $\beta_0$ instead of $\beta_0 = 100$. 0: two of the four quantities correct with valid method and no conceptual error listed under −2. −1: only one of the four quantities correct, or arithmetic/algebraic slips across three or more quantities without asserting a conceptual error listed under −2. −2 (asserted as fact): none of the four quantities correct, or a fundamental conceptual error such as $R_{out} = 1/g_m$ or $R_{out} = r_{oa} \approx 150.5\ \Omega$ (ignoring $R_o$, $r_\pi$, or the $1/(1+T)$ feedback reduction), or inverting the feedback impedance factor (dividing $R_{in}$ by $1+T$ or multiplying $R_{out}$ by $1+T$).
