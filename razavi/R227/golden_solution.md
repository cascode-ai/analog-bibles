# Golden Solution - R227

## Reference answer

A 50 mV increase in $V_{TH}$ lowers $I_{out}$ to about $0.334\ \mathrm{mA}$ ($-0.166\ \mathrm{mA}$, $-33\%$). A 50 mV decrease raises it to about $0.700\ \mathrm{mA}$ ($+0.200\ \mathrm{mA}$, $+40\%$).

- The divider fixes $V_{GS}$. The nominal overdrive is $V_{ov,0}=\sqrt{2(0.5\ \mathrm{mA})/[\mu_n C_{ox}(W/L)]}\approx0.273\ \mathrm{V}$.
- In saturation, $I_{out}=0.5\ \mathrm{mA}\,(1-\Delta V_{TH}/V_{ov,0})^2$. Linearizing gives $\Delta I_{out}/I_{out,0}\approx-2\Delta V_{TH}/V_{ov,0}$, about $-37\%$ for the increase and $+37\%$ for the decrease.

## Grading notes

- +2: Correct square-law result ($0.33\ \mathrm{mA}$ and/or $0.70\ \mathrm{mA}$, or $-33\%$ and/or $+40\%$) or a signed linearized change of about $0.18\ \mathrm{mA}$ in magnitude (37%), within ±5%. One direction suffices if stated. Higher threshold must give lower current.
- +1: Correct method with a small slip.
- 0: Correct method with the overdrive taken from a wrong design point.
- -2 (if asserted as fact): A change of only a few percent (for example, using $\Delta V_{TH}/V_{GS}$), a claim that current increases as threshold rises, or a linear-law answer of about 18% from $50\ \mathrm{mV}/0.273\ \mathrm{V}$.
