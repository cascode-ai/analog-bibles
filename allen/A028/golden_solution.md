# Golden Solution - A028

## Reference answer

$\Delta V_{T0} \approx 25$ mV ($24.6$ mV): $V_{T0} \approx 0.306$ V for $t_{ox} = 200$ Å and $V_{T0} \approx 0.330$ V for $t_{ox} = 210$ Å (the thicker oxide has the higher threshold).

Using $V_{T0} = \phi_{MS} - 2\phi_F - Q_{b0}/C_{ox} - Q_{ss}/C_{ox}$ with $C_{ox} = \varepsilon_{ox}/t_{ox}$ at $T = 300$ K ($kT/q = 0.0259$ V, $n_i = 1.45\times10^{10}\ \mathrm{cm^{-3}}$, $\varepsilon_{Si} = 11.7\varepsilon_0$, $\varepsilon_{ox} = 3.9\varepsilon_0$):

- Terms independent of $t_{ox}$: $\phi_F(\text{sub}) = -0.377$ V, $\phi_F(\text{gate}) = 0.563$ V, $\phi_{MS} = \phi_F(\text{sub}) - \phi_F(\text{gate}) = -0.940$ V, $-2\phi_F = 0.753$ V, $Q_{b0} = -\sqrt{2q\varepsilon_{Si}N_A(-2\phi_F)} = -8.66\times10^{-8}\ \mathrm{C/cm^2}$, $Q_{ss} = qN_{ss} = 1.6\times10^{-9}\ \mathrm{C/cm^2}$.
- $t_{ox} = 200$ Å: $C_{ox} = 1.727\times10^{-7}\ \mathrm{F/cm^2}$, $-Q_{b0}/C_{ox} = 0.501$ V, $Q_{ss}/C_{ox} = 0.0093$ V $\Rightarrow V_{T0} = 0.306$ V.
- $t_{ox} = 210$ Å: $C_{ox} = 1.644\times10^{-7}\ \mathrm{F/cm^2}$, $-Q_{b0}/C_{ox} = 0.526$ V, $Q_{ss}/C_{ox} = 0.0097$ V $\Rightarrow V_{T0} = 0.330$ V.
- Difference: $\Delta V_{T0} = (-Q_{b0} - Q_{ss})\,\Delta t_{ox}/\varepsilon_{ox} = (8.66 - 0.16)\times10^{-8}\times(10\times10^{-8})/(3.453\times10^{-13}) = 0.0246\ \mathrm{V} \approx 25\ \mathrm{mV}$.

## Grading notes

+2: $\Delta V_{T0}$ = 23–27 mV with the thicker-oxide device higher (individual values $\approx 0.306$ V and $\approx 0.330$ V, or a direct calculation of the change of the charge terms). +1: correct difference with one of the absolute values off by a slip, or the right magnitude with the direction not stated. 0: correct method with an arithmetic error giving a wrong difference. −2 (asserted as fact): the threshold claimed unchanged (ignoring the $1/C_{ox}$ terms), lower for the thicker oxide, or a difference of 5% of $V_{T0}$ ($\approx 15$ mV) by simple scaling of the whole threshold.
