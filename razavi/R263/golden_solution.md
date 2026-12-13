# Golden Solution - R263

## Reference answer

Use grounded bulks and a square-law model with $\lambda\approx0$. Let $\beta=\mu_n C_{\rm ox}(W/L)$ and $V_T(S)=0.7\,\mathrm V+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$, with $\Phi=0.9\,\mathrm V$ and $\gamma=0.45\,\mathrm{V}^{1/2}$.

- The diode-connected $M_2$ has its source grounded and carries $I_{\rm REF}$, so $V_X=0.7\,\mathrm V+\sqrt{2I_{\rm REF}/\beta}$ is constant.
- The source $S$ of $M_1$ charges from zero according to $C_1\,dS/dt=I_{D1}$, with $V_Y=V_{DD}-R_1I_{D1}$. The overdrive $u=V_X-S-V_T(S)$ decreases. For sufficient supply headroom, $S$ approaches the solution of $S+V_T(S)=V_X$, $I_{D1}\to0$, and $V_Y\to V_{DD}$.
- If $V_{DD}-R_1I_{\rm REF}\ge V_X-V_T(0)$, $M_1$ starts saturated at $V_Y(0^+)=V_{DD}-R_1I_{\rm REF}$ and stays saturated since $V_Y$ rises and $V_X-V_T(S)$ does not. Otherwise use the triode load line $(V_{DD}-V_Y)/R_1=\beta[u(V_Y-S)-(V_Y-S)^2/2]$ while $S\le V_Y<V_X-V_T(S)$.
- In the saturated tail, $V_{DD}-V_Y$ falls as $1/t^2$. Ignoring body effect as well, an initially saturated branch gives $I_{D1}=I_{\rm REF}/(1+t/\tau)^2$ with $\tau=2C_1/\sqrt{2\beta I_{\rm REF}}$.

![Time plots of Vₓ and Vᵧ](/q/R263/solution-waveforms.svg)

## Grading notes

- +2: draws constant $V_X$ and $V_Y$ rising from the applicable initial value to $V_{DD}$, driven by the falling current as the source capacitor charges. The exact time law is optional.
- +1: correct trends with an omitted initial value or an exponential description of the square-law tail.
- 0: correct $V_Y$ but changing $V_X$.
- −2: draws $V_Y$ falling or remaining at its initial loaded level, or lets the source charge to $V_X$.
