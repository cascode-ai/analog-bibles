# Golden Solution - G149

## Reference answer

$\mathrm{CMRR}_{\min} = 10^4$ ($80\ \mathrm{dB}$; strictly $\mathrm{CMRR} > 10^4$ so that the input-referred offset magnitude remains strictly less than $1\ \mathrm{mV}$ at $V_{IC} = \pm 10\ \mathrm{V}$).

- Let $R_1 = 1\ \mathrm{k\Omega}$ be each input resistor and $R_2 = 1\ \mathrm{M\Omega}$ be the feedback and ground-reference resistors in [Fig. 1] (ideal differential gain magnitude $R_2/R_1 = 10^3$).
- A finite op-amp $\mathrm{CMRR} = |A_{dm}/A_{cm}| = |\partial V_{OS,\mathrm{oa}}/\partial V_{IC,\mathrm{oa}}|^{-1}$ produces an op-amp input offset shift $|\Delta V_{OS,\mathrm{oa}}| = |\Delta V_{IC,\mathrm{oa}}|/\mathrm{CMRR}$ when the op amp's own common-mode input changes by $\Delta V_{IC,\mathrm{oa}}$.
- With perfectly matched resistors, the resistive network introduces two exact reciprocal factors that cancel identically: the input divider attenuates $V_{IC}$ to the op-amp terminals by $R_2/(R_1+R_2) = 1000/1001 \approx 0.999$, while referring an op-amp input offset back to the instrumentation-amplifier input multiplies by the noise-to-signal gain ratio $(1 + R_2/R_1)/(R_2/R_1) = (R_1+R_2)/R_2 = 1001/1000 = 1.001$. Their product is identically $1$ (equivalently, at $v_{\mathrm{out}} = 0$ both differential and common-mode inputs share the same divider factor $R_2/(R_1+R_2)$, so $\mathrm{CMRR}_{\mathrm{cl}} = \mathrm{CMRR}$ exactly even for finite $A_{dm}$). Hence $|\Delta V_{OS,\mathrm{in}}| = |\Delta V_{IC}|/\mathrm{CMRR}$.
- Because the offset is nulled at $V_{IC} = 0$, the largest common-mode excursion over $[-10\ \mathrm{V},\,+10\ \mathrm{V}]$ is $|\Delta V_{IC}|_{\max} = 10\ \mathrm{V}$. Requiring
  $$
  \frac{10\ \mathrm{V}}{\mathrm{CMRR}} < 1\ \mathrm{mV}
  $$
  yields $\mathrm{CMRR} > 10^4$, i.e., a minimum op-amp CMRR of $10^4$ ($20\log_{10} 10^4 = 80\ \mathrm{dB}$).

## Grading notes

+2: $\mathrm{CMRR} \ge 10^4$ ($80\ \mathrm{dB}$, or strictly $> 10^4$), within $\pm 2\%$, using $|\Delta V_{OS}| = |\Delta V_{IC}|/\mathrm{CMRR}$ with a $10\ \mathrm{V}$ excursion from the nulled point $V_{IC} = 0$. +1: $2\times 10^4$ ($86\ \mathrm{dB}$) obtained by using the full $20\ \mathrm{V}$ range when the null is explicitly assumed at one end of the range (a stated, consistent reading), or the right numerical result with a sloppy definition of CMRR. 0: right relation but wrong numerical value through an arithmetic slip. -2 (asserted as fact): $\mathrm{CMRR} = 10^{-4}$ or inverted-ratio errors (such as $1\ \mathrm{mV}/10\ \mathrm{V}$), CMRR multiplied or divided by the closed-loop gain of $1000$ (giving $10^7$ or $10$), or the claim that the closed-loop configuration makes op-amp CMRR irrelevant.
