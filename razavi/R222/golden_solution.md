# Golden solution - R222

## Reference answer

At fixed $I_{SS}$, increasing $W/L$ reduces the transition half-width $\Delta V_{in1}=\sqrt{2I_{SS}/k}$, where $k=\mu_nC_{ox}(W/L)$. The two drain-current transitions steepen, with their end levels still $0$ and $I_{SS}$ and their crossing at $I_{SS}/2$. The $G_m$ curve becomes narrower and taller.

$$
\int_{-\infty}^{\infty}G_m\,d(\Delta V_{in})
=[I_{D1}-I_{D2}]_{\mathrm{left}}^{\mathrm{right}}
=I_{SS}-(-I_{SS})=2I_{SS}.
$$

The area is fixed and the width $2\Delta V_{in1}$ shrinks, increasing the average height. The square-law curves have the same normalized shape, so the peak grows in the same proportion as the average, as $\sqrt{W/L}$. Specifically, $G_{m,\mathrm{peak}}=\sqrt{kI_{SS}}$.

![Drain-current comparison at two width-to-length ratios](/q/R222/solution-currents.svg)

![Overall transconductance comparison at fixed tail current](/q/R222/solution-gm.svg)

## Grading notes

- +2: Gives narrower and steeper current transitions, a narrower and taller $G_m$ curve, area $2I_{SS}$ from the fully steered endpoints, and peak growth proportional to $\sqrt{W/L}$ using the fixed area and shrinking width.
- +1: Gives $I_{SS}$ for the area through a per-device interpretation or a factor-of-two slip, with the rest of the argument correct.
- 0: Gives the correct qualitative changes without the area argument.
- -2 (asserted as fact): Claims larger $W/L$ widens the transition, changes the fully steered current levels, or changes the area.
