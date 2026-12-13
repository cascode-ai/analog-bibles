# Golden Solution - R262

## Reference answer

Use the square-law model with grounded bulks and neglect channel-length modulation for the sketch. Let $\beta=\mu_n C_{\rm ox}(W/L)$, $V_{T0}=0.7\,\mathrm V$, and $V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$, with $\Phi=0.9\,\mathrm V$ and $\gamma=0.45\,\mathrm{V}^{1/2}$.

- The ideal reference current charges $C_1$ at the source $S$ of diode-connected $M_2$. With $S(0)=0$, $S=I_{\rm REF}t/C_1$ and $V_X=S+V_T(S)+\sqrt{2I_{\rm REF}/\beta}$. Thus $V_X$ rises almost linearly from $V_{T0}+\sqrt{2I_{\rm REF}/\beta}$.
- The source of $M_1$ is grounded. With $u=V_X-V_{T0}$, saturation gives $V_Y=V_{DD}-R_1\beta u^2/2$ when $V_Y\ge u$. If $M_1$ starts saturated, $V_Y(0^+)=V_{DD}-R_1I_{\rm REF}$.
- In triode, solve $(V_{DD}-V_Y)/R_1=\beta(uV_Y-V_Y^2/2)$ for $0\le V_Y\le u$. $V_Y$ falls continuously through the boundary $V_Y=u$ and approaches zero as the ideal ramp continues. The same load line also covers a triode start. A physical source need only follow this sketch while it supplies $I_{\rm REF}$. Later voltages depend on its compliance characteristic.

![Time plots of Vₓ and Vᵧ](/q/R262/solution-waveforms.svg)

## Grading notes

- +2: identifies the capacitor charging path and the rising $V_X$, then gives a falling $V_Y$ with the correct starting value for the chosen operating region and the triode behavior. A physical compliance limit is optional when using the ideal source.
- +1: correct trends with the initial $V_Y$ or the operating-region qualification missing.
- 0: correct $V_X$ but incorrect $V_Y$ trend.
- −2: holds $V_X$ at a fixed diode voltage, makes $V_Y$ rise toward $V_{DD}$, or sets an $R_1C_1$ charging time for $V_X$.
