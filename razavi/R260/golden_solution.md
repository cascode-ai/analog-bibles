# Golden solution - R260

## Reference answer

Assuming the output node voltage is high enough to keep $M_3$ saturated (and $M_4$ saturated), near the intended saturation edge of $M_2$ the output current is low by about $6$–$7\%$. The follower sets $V_{DS2}=V_{GS0}+V_{GS1}-V_{GS4}-V_{GS3}\approx V_{GS1}-V_{GS4}$, while $V_{DS1}=V_{GS1}$. The gates of $M_1$ and $M_2$ share $V_{GS1}$, so their saturated-current ratio gives
$$
\frac{I_{out}-I_{REF}}{I_{REF}}\approx-\frac{\lambda V_{GS4}}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{TH}}{1+\lambda V_{GS1}}.
$$
For example, $\lambda=0.1\ \mathrm{V^{-1}}$ and $V_{GS1}=0.9\ \mathrm V$ give approximately $-6.4\%$ when $V_{GS4}\approx0.7\ \mathrm V$.

## Grading notes

- +2: Uses the drain bias $V_{DS2}\approx V_{GS1}-V_{GS4}\approx V_{GS1}-V_{TH}$ and compares it with $V_{DS1}=V_{GS1}$, giving the fractional deficit $\lambda V_{TH}/(1+\lambda V_{GS1})$ or about $6$–$7\%$ (accept $5$–$8\%$).
- +1: Correct mechanism and sign with only $\lambda\,\Delta V$ given and no identification of $\Delta V\approx V_{TH}$, or a magnitude slip by a factor of about $1.5$.
- 0: Correct drain bias with no quantified mismatch.
- -2 (asserted as fact): Claims zero mismatch, $I_{out}>I_{REF}$, or a mismatch of tens of percent from unequal gate-source voltages of the mirror pair.
