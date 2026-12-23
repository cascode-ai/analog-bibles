# Golden Solution - G278

## Reference answer

$T \approx 838$, $v_o/v_i \approx 0.9988$, $R_{in} \approx 839\ \mathrm{M\Omega}$, $R_{out} \approx 0.235\ \Omega$.

- $g_m = \sqrt{2k'(W/L)I_D} = \sqrt{2(180\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 4.2426\ \mathrm{mS} \approx 4.243\ \mathrm{mS}$; $g_{mb} = g_m\,\gamma/(2\sqrt{2|\phi_f| + V_{SB}})\big|_{V_{SB}=0} = (4.2426\ \mathrm{mS})(0.3\ \mathrm{V^{1/2}})/(2\sqrt{0.6\ \mathrm{V}}) = 0.8216\ \mathrm{mS} \approx 0.822\ \mathrm{mS}$; $1/(g_m+g_{mb}) = 197.46\ \Omega \approx 197.5\ \Omega$.
- The feedback network is the direct wire from output to inverting input (series–shunt feedback): $f = h_{12f} = 1$, $h_{11f} = 0$, $h_{22f} = 0$ (no loading on the basic amplifier; forward transmission $|h_{21f}| = 1 \ll |h_{21a}| = g_m a_v R_i \approx 4.24\times 10^6$ is negligible).
- Basic amplifier: no gate current flows in $R_o$, so $v_g = a_v(v_+ - v_-)$ and $a = a_v\,g_m/(g_m+g_{mb}) = 1000\times 0.83777 = 837.8 \approx 838$; $T = af = 837.8 \approx 838$.
- $A = v_o/v_i = a/(1+T) = 837.77/838.77 = 0.99881 \approx 0.9988$ (gain error $1/(1+T) \approx 0.12\%$).
- $R_{in} = R_i(1+T) = (1\ \mathrm{M\Omega})(838.77) = 838.8\ \mathrm{M\Omega} \approx 839\ \mathrm{M\Omega}$; $R_{out} = [1/(g_m+g_{mb})]/(1+T) = 197.46\ \Omega/838.77 = 0.2354\ \Omega \approx 0.235\ \Omega$.

## Grading notes

Four quantities. +2: $T$ 820–855, gain 0.9987–0.9989 (or "≈ 0.999, error ≈ 0.12%"), $R_{in}$ 0.82–0.86 GΩ (820–860 MΩ), $R_{out}$ 0.230–0.240 Ω, with the body effect included. +1: body effect neglected ($T = 1000$, gain $\approx 0.9990$, $R_{in} \approx 1.00\ \mathrm{G\Omega}$, $R_{out} \approx 0.235\ \Omega$) with an otherwise correct two-port feedback method, or one value slipped. 0: two of four right with valid setup. −2 (asserted as fact): output resistance $1/g_m$ without feedback reduction, $R_{in}$ divided by $(1+T)$, or a voltage drop across $R_o$ assumed (gate current).
