# Golden solution - R257

## Reference answer

For $I_{REF}>0$ within the supply rails, $V_X$ rises and $V_Y$ falls. $M_1$ is in triode throughout, so $d=V_X-V_Y>0.7\ \mathrm{V}$. While $M_4$ is saturated, $d=0.7\ \mathrm{V}+\sqrt{2I_{REF}/\beta_n}$. At $d=0.8\ \mathrm{V}$, or $I_{REF}=\beta_n(0.1\ \mathrm{V})^2/2$, $M_4$ enters triode as well. The curves depend on the NMOS and PMOS strengths $\beta_n,\beta_p$.

All-saturation would require $I_{D2}=I_{REF}+|I_{D4}|$ with $|I_{D4}|=|I_{D3}|=I_{D1}=I_{D2}$, hence $I_{REF}=0$. The ideal model admits more than one state at exactly zero current. The sketch uses the limit of the positive-current branch there.

![Supply-bounded node voltages and low-current detail](/q/R257/solution-voltages.svg)

## Grading notes

- +2: Explains why all saturation is impossible at positive reference current, gives $M_1$ in triode and $d>0.7\ \mathrm{V}$, and shows $V_X$ rising and $V_Y$ falling. $M_4$ enters triode after the small-current region. The zero-current degeneracy is a useful addition.
- +1: Recognizes the triode state but omits or misstates the trends.
- 0: Identifies the inconsistency of all saturation without describing the resulting state.
- -2 (asserted as fact): Gives ordinary current-mirror behaviour with $V_X=V_{GS}(I_{REF})$, or claims $V_X=V_Y$.
