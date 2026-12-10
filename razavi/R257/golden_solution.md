# Golden solution - R257

## Reference answer

Take matched NMOS $M_1,M_2$ (sources/bulks grounded, $V_{THn}=0.7\ \mathrm{V}$, $\beta_n=\mu_nC_{ox}(W/L)_n$), matched PMOS $M_3,M_4$ (sources/bulks at $V_{DD}=3\ \mathrm{V}$, $|V_{THp}|=0.8\ \mathrm{V}$, $\beta_p=\mu_pC_{ox}(W/L)_p$), $I_{REF}\ge0$, and $d=V_X-V_Y$. Across the rail-bounded sweep up to $V_X=V_{DD}$, $V_X$ rises and $V_Y$ falls.

- With Table 2.1 $\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$, the all-saturation loop gain is $G(V_X,V_Y)=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}$. At $I_{REF}=0$, besides all-off, there is a unique stable all-saturated self-bias at $V_X=V_Y$ ($G=1$; $1.254\ \mathrm{V}$, $0.463\ \mathrm{mA}$ in the example). Small positive $I_{REF}$ stays all-saturated ($V_X>V_Y$, $G<1$) until $M_1$ enters triode at $d=0.7\ \mathrm{V}$ ($0.1656\ \mathrm{mA}$) and $M_4$ enters triode at $d=0.8\ \mathrm{V}$ ($0.2214\ \mathrm{mA}$).
- In the idealized $\lambda=0$ limit, $G\equiv1$ makes $I_{REF}=0$ degenerate up to $V_Y(0^+)=2.2\ \mathrm{V}/(1+\sqrt{\beta_n/\beta_p})$, $V_X(0^+)=V_Y(0^+)+0.7\ \mathrm{V}$. Any $I_{REF}>0$ puts $M_1$ in triode ($d=0.7\ \mathrm{V}+\sqrt{2I_{REF}/\beta_n}$ while $M_4$ is saturated), and $M_4$ enters triode at $I_{REF}=\beta_n(0.1\ \mathrm{V})^2/2$ ($0.0134\ \mathrm{mA}$).
- If the sizing ratio $k=[(W/L)_1/(W/L)_2]\cdot[(W/L)_4/(W/L)_3]\ne1$, then even for $\lambda=0$, $k<1$ starts in all-saturation ($I_{D2}=I_{REF}/(1-k)$) while $k>1$ latches into triode at $I_{REF}=0$.

![Supply-bounded node voltages and low-current detail](/q/R257/solution-voltages.svg)

## Grading notes

- +2: Correctly identifies the positive-feedback mirror loop ($I_{D2}=I_{REF}+|I_{D4}|$, $I_{D1}=|I_{D3}|$) and shows $V_X$ rising and $V_Y$ falling across $I_{REF}>0$, under either model: (a) Table 2.1 $\lambda\ne0$ (unique non-zero all-saturated self-bias $V_X=V_Y$ at $I_{REF}=0$, an initial all-saturated region where $V_X>V_Y$, followed by $M_1$ entering triode at $d=0.7\ \mathrm{V}$ and $M_4$ at $d=0.8\ \mathrm{V}$), or (b) idealized $\lambda=0$ (explains why all-saturation fails for $I_{REF}>0$, puts $M_1$ in triode for all $I_{REF}>0$ with $d>0.7\ \mathrm{V}$, and shows $M_4$ entering triode at $d=0.8\ \mathrm{V}$). Discussing $k\ne1$ or zero-current degeneracy under $\lambda=0$ is a useful addition.
- +1: Recognizes the positive-feedback loop and triode clamping mechanism, but omits or misstates the curve trends or region transitions under the chosen model.
- 0: Identifies the $\lambda=0$ all-saturation inconsistency without describing or sketching the resulting voltages.
- -2 (asserted as fact): Gives ordinary open-loop mirror behavior $V_X=V_{GS}(I_{REF})$ ignoring $M_3$–$M_4$, or claims $V_X=V_Y$ throughout the positive-$I_{REF}$ sweep.
