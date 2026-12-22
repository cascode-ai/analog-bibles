# Detailed solution - R260

### Trace the two mirror drain voltages

Assume the output node voltage (drain of $M_3$) is high enough to keep $M_3$ saturated, and that $M_4$ is also saturated. The two diode-connected reference devices carry $I_{REF}$. Thus $V_{b1}=V_{GS0}+V_{GS1}$. The follower sets the upper output gate at $V_{G3}=V_{b1}-V_{GS4}$. The source of $M_3$ is the drain of $M_2$, and the two devices carry the same $I_{out}$. With the lower sources grounded,
$$V_{DS2}=V_{GS0}+V_{GS1}-V_{GS4}-V_{GS3},\qquad V_{DS1}=V_{GS1},\qquad V_{GS2}=V_{GS1}.$$

At $\gamma=0$ the two identical upper devices $M_0,M_3$ have equal thresholds. At zeroth order in $\lambda$ and for $M_2$ near its saturation edge, they carry nearly equal currents, so $V_{GS3}\approx V_{GS0}$. The wide, lightly biased follower has $V_{GS4}\approx V_{TH}$ because its required overdrive is small. Hence $V_{DS2}\approx V_{GS1}-V_{TH}$, the intended edge. The exact difference $V_{GS0}-V_{GS3}$ can be retained if the output bias is known.

### Divide the square-law currents

Let $\beta=\mu_n C_{ox}(W/L)$ for the identical transistors $M_0$–$M_3$. Using $I_D=\beta(V_{GS}-V_{TH})^2(1+\lambda V_{DS})/2$ for the saturated lower devices and $I_{out}=I_{D2}$, divide by the reference current $I_{D1}=I_{REF}$. Their common overdrive factor cancels. Substituting the drain-voltage expression gives
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda(V_{GS0}-V_{GS3}-V_{GS4})}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{GS4}}{1+\lambda V_{GS1}}
\approx-\frac{\lambda V_{TH}}{1+\lambda V_{GS1}}.
$$
This comparison is exact for $M_2$ in saturation when the $V_{GS0}-V_{GS3}$ term is retained. At the edge the triode and saturation expressions agree. If $M_2$ is slightly in triode, the unmodulated square-law current falls by $\beta(V_{ov2}-V_{DS2})^2/2$ relative to its saturation value, so a small shortfall affects the estimate only at second order in that shortfall. A larger shortfall requires the triode law.

With typical $V_{GS1}=0.9\ \mathrm V$, the first-order estimate is $-(0.1\ \mathrm{V^{-1}})(0.7\ \mathrm V)/(1+0.09)=-6.42\%$.

### Check a feasible operating point

As an illustrative numerical check, choose $\beta=5.36\ \mathrm{mA/V^2}$ for $M_0$–$M_3$, $\beta_4=53.6\ \mathrm{mA/V^2}$, $I_{REF}=100\ \mu\mathrm A$, $I_1=5\ \mu\mathrm A$, $V_{DD}=3\ \mathrm V$, and output voltage $2\ \mathrm V$. The diode and follower laws are
$$
I_{REF}=\tfrac12\beta(V_{GS1}-V_{TH})^2(1+\lambda V_{GS1}),\qquad
I_1=\tfrac12\beta_4(V_{GS4}-V_{TH})^2[1+\lambda(V_{DD}-V_{G3})].
$$
They give $V_{GS1}=V_{GS0}=0.88515\ \mathrm V$, $V_{GS4}=0.71250\ \mathrm V$, and $V_{G3}=1.05779\ \mathrm V$. At the drain node of $M_2$ (the source of $M_3$), equate the square-law currents of $M_2$ and $M_3$ with $V_{GS3}=V_{G3}-V_{DS2}$ and $V_{DS3}=2\ \mathrm V-V_{DS2}$. The root $V_{DS2}=0.18588\ \mathrm V$ slightly exceeds $V_{ov2}=0.18515\ \mathrm V$. $M_3$ and $M_4$ also have drain-source voltages above their overdrives. The resulting $I_{out}=93.576\ \mu\mathrm A$ confirms a deficit of $6.42\%$ at this bias.
