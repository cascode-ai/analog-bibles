# Golden Solution - A023

## Reference answer

An increase of $\Delta v_D = V_t \ln 10 = \dfrac{kT}{q}\ln 10 \approx 59.6\ \mathrm{mV}$ ($\approx 60\ \mathrm{mV}$ per decade of current) at room temperature ($T = 300\ \mathrm{K}$, $V_t \approx 25.9\ \mathrm{mV}$, ideal diode $n = 1$).

In forward bias ($v_D \gg V_t$), $i_D = I_s[\exp(v_D/V_t) - 1] \approx I_s\exp(v_D/V_t)$, so

$$
\frac{i_{D2}}{i_{D1}} = \exp\!\left(\frac{v_{D2} - v_{D1}}{V_t}\right) = 10
\quad\Rightarrow\quad
\Delta v_D = v_{D2} - v_{D1} = V_t\ln 10 = (25.9\ \mathrm{mV})(2.303) \approx 59.6\ \mathrm{mV}.
$$

## Grading notes

+2: 59–60 mV (an increase of $v_D$) derived from the exponential law ($kT/q = 25.9\ \mathrm{mV}$ or $26\ \mathrm{mV}$ both fine). +1: the correct value with no derivation. 0: correct expression $V_t\ln 10$ with a numerical slip. −2 (asserted as fact): 25.9 mV ($\log_{10}$ used in place of $\ln$), 0.7 V, 2.3 mV, or a decrease of $v_D$.
