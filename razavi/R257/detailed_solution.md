# Detailed solution - R257

### 1. Modeling assumptions and positive-feedback loop gain

Assume matched device pairs: $M_1,M_2$ are identical NMOS devices with sources and bulks grounded ($V_{SB}=0$, $V_{THn}=0.7\ \mathrm{V}$, $\beta_n=\mu_nC_{ox}(W/L)_n$) and $M_3,M_4$ are identical PMOS devices with sources and bulks tied to the textbook default supply $V_{DD}=3\ \mathrm{V}$ ($V_{BS}=0$, $|V_{THp}|=0.8\ \mathrm{V}$, $\beta_p=\mu_pC_{ox}(W/L)_p$). Sweep $I_{REF}\ge0$ within the supply rails ($V_X\le V_{DD}$).

Use positive current magnitudes. KCL at X and Y gives
$$
I_{D2}=I_{REF}+|I_{D4}|,\qquad I_{D1}=|I_{D3}|.
$$
Let $d=V_X-V_Y$. Diode-connected $M_2$ and $M_3$ are always saturated when conducting. The triode conditions for the mirror outputs $M_1$ and $M_4$ (with $V_{SG4}=V_{DD}-V_Y$, $V_{SD4}=V_{DD}-V_X$) are
$$
\begin{aligned}
M_1\ \text{in triode} &\iff V_Y < V_X-V_{THn} \iff d > 0.7\ \mathrm{V},\\
M_4\ \text{in triode} &\iff V_{SD4} < V_{SG4}-|V_{THp}| \iff d > 0.8\ \mathrm{V}.
\end{aligned}
$$
Because $V_{THn}<|V_{THp}|$, $M_1$ always enters triode before $M_4$ as $d$ increases.

If the sizing loop gain $k=[(W/L)_1/(W/L)_2]\cdot[(W/L)_4/(W/L)_3]$ is not unity, the low-current behavior changes even for $\lambda=0$: for $k<1$, the loop starts in all-saturation from $I_{REF}=0$ with $I_{D2}=I_{REF}/(1-k)$ until $d$ reaches $0.7\ \mathrm{V}$; for $k>1$, the loop latches into triode even at $I_{REF}=0$. The matched case $k=1$ analyzed below is a knife-edge between those two regimes, so Table 2.1 channel-length modulation plays a major structural role at low currents.

### 2. Table 2.1 model with channel-length modulation ($\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$)

When all four devices are saturated ($d\le0.7\ \mathrm{V}$), the loop-current gain $G=|I_{D4}|/I_{D2}$ equals
$$
G(V_X,V_Y)=\frac{I_{D1}}{I_{D2}}\cdot\frac{|I_{D4}|}{|I_{D3}|}
=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}.
$$
- For $V_Y>V_X$, $G>1$ (cannot balance $I_{REF}\ge0$).
- At $I_{REF}=0$, $G=1$ uniquely selects $V_X=V_Y=V_0$ (besides the trivial all-off equilibrium $V_X\le0.7\ \mathrm{V}$, $V_Y\ge2.2\ \mathrm{V}$), where $I_{D1}=|I_{D3}|$ fixes the unique stable non-zero self-biased operating point:
$$
\frac{\beta_n}{2}(V_0-0.7\ \mathrm{V})^2(1+\lambda_n V_0)=\frac{\beta_p}{2}(2.2\ \mathrm{V}-V_0)^2[1+\lambda_p(3\ \mathrm{V}-V_0)].
$$
- For positive $I_{REF}$, $I_{REF}=I_{D2}[1-G(V_X,V_Y)]>0$ requires $G<1$, i.e., $V_X>V_Y$. As $I_{REF}$ increases from zero, $V_X$ rises and $V_Y$ falls continuously inside the all-saturated region until $d=V_X-V_Y$ reaches $0.7\ \mathrm{V}$, where $M_1$ enters triode.
- Above $d=0.7\ \mathrm{V}$, $M_1$ is in triode while $M_4$ stays saturated until $d=0.8\ \mathrm{V}$, beyond which both $M_1$ and $M_4$ operate in triode up to $V_X=V_{DD}$ ($V_{SD4}=0$, where $I_{REF}=I_{D2}=\frac{\beta_n}{2}(2.3\ \mathrm{V})^2(1+3\lambda_n)$).

### 3. Closed-form idealized $\lambda=0$ limit

Setting $\lambda_n=\lambda_p=0$ collapses $G\equiv1$ throughout all-saturation, so $I_{REF}=I_{D2}-|I_{D4}|=0$ for any common saturation current up to the $d=0.7\ \mathrm{V}$ edge (degenerate zero-current state). Any $I_{REF}>0$ therefore forces $M_1$ into triode immediately ($d>0.7\ \mathrm{V}$).

With $V_{DD}-V_Y-|V_{THp}|=2.2\ \mathrm{V}-V_Y$, the $\lambda=0$ currents are
$$
\begin{aligned}
I_{D2}&=\frac{\beta_n}{2}(V_X-0.7\,\mathrm{V})^2,\qquad
I_{D1}=\beta_n\left[(V_X-0.7\,\mathrm{V})V_Y-\frac{V_Y^2}{2}\right],\\
|I_{D3}|&=\frac{\beta_p}{2}(2.2\,\mathrm{V}-V_Y)^2,\\
|I_{D4}|&=
\begin{cases}
\frac{\beta_p}{2}(V_{SG4}-|V_{THp}|)^2,& d\le0.8\,\mathrm{V},\\
\beta_p\left[(V_{SG4}-|V_{THp}|)V_{SD4}-V_{SD4}^2/2\right],&d>0.8\,\mathrm{V}.
\end{cases}
\end{aligned}
$$
Writing $I_{REF}=(I_{D2}-I_{D1})+(|I_{D3}|-|I_{D4}|)$ and completing the square for each mirror pair gives the closed-form $\lambda=0$ system:
$$
\begin{aligned}
I_{REF}&=\tfrac12\beta_n(d-0.7\,\mathrm{V})^2+\tfrac12\beta_p\max(d-0.8\,\mathrm{V},0)^2,\\
\beta_n[(d-0.7\,\mathrm{V})V_Y+V_Y^2/2]&=\tfrac12\beta_p(2.2\,\mathrm{V}-V_Y)^2,\qquad V_X=d+V_Y.
\end{aligned}
$$
Differentiating the second equation gives
$$
\frac{dV_Y}{dd}=-\frac{\beta_n V_Y}{\beta_n(d-0.7\,\mathrm{V}+V_Y)+\beta_p(2.2\,\mathrm{V}-V_Y)}\in(-1,0),
$$
confirming that $V_Y$ falls and $V_X=d+V_Y$ rises monotonically. Taking $d\to0.7\ \mathrm{V}^+$ yields the right-hand zero-current limits
$$
V_Y(0^+)=\frac{2.2\,\mathrm{V}}{1+\sqrt{\beta_n/\beta_p}},\qquad
V_X(0^+)=V_Y(0^+)+0.7\,\mathrm{V}.
$$
$M_4$ enters triode at $d=0.8\ \mathrm{V}$, i.e., $I_{REF}=\beta_n(0.1\ \mathrm{V})^2/2$, and $V_X$ reaches $V_{DD}=3\ \mathrm{V}$ at $I_{REF}=\beta_n(2.3\ \mathrm{V})^2/2$.

### 4. Numerical example and comparison

Take illustrative coefficients $\beta_n=2.68\ \mathrm{mA/V^2}$ and $\beta_p=0.768\ \mathrm{mA/V^2}$ (corresponding to $W/L=20$ with standard Table 2.1 Level 1 process values $\mu_nC_{ox}=134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox}=38.4\ \mu\mathrm{A/V^2}$).

With Table 2.1 $\lambda_n=0.1\ \mathrm{V}^{-1}$, $\lambda_p=0.2\ \mathrm{V}^{-1}$ (Level 1 continuous $(1+\lambda V_{DS})$):
- Self-bias at $I_{REF}=0$: $V_X=V_Y=1.2543\ \mathrm{V}$ ($I_0=0.4633\ \mathrm{mA}$, all four devices saturated).
- At $I_{REF}=0.100\ \mathrm{mA}$: $(V_X,V_Y)=(1.4587,0.9509)\ \mathrm{V}$, $d=0.5077\ \mathrm{V}<0.7\ \mathrm{V}$ (all four still saturated).
- $M_1$ enters triode ($d=0.7\ \mathrm{V}$) at $I_{REF}=0.1656\ \mathrm{mA}$ with $(V_X,V_Y)=(1.5381,0.8381)\ \mathrm{V}$.
- $M_4$ enters triode ($d=0.8\ \mathrm{V}$) at $I_{REF}=0.2214\ \mathrm{mA}$ with $(V_X,V_Y)=(1.5832,0.7832)\ \mathrm{V}$ (if $(1+\lambda V_{DS})$ is omitted in triode, this shifts to $0.3084\ \mathrm{mA}$).
- Rail limit $V_X=V_{DD}=3\ \mathrm{V}$ at $I_{REF}=9.2152\ \mathrm{mA}$.

In the idealized $\lambda=0$ limit:
- Zero-current right-hand limits: $V_X(0^+)=1.4671\ \mathrm{V}$, $V_Y(0^+)=0.7671\ \mathrm{V}$.
- $M_4$ enters triode at $I_{REF}=(2.68\ \mathrm{mA/V^2})(0.1\ \mathrm{V})^2/2=0.01340\ \mathrm{mA}$, where $(V_X,V_Y)=(1.5060,0.7060)\ \mathrm{V}$.
- At $I_{REF}=0.100\ \mathrm{mA}$ ($z=d-0.8\ \mathrm{V}>0$), $(1.724\ \mathrm{mA/V^2})z^2+(0.268\ \mathrm{mA/V})z-0.08660\ \mathrm{mA}=0$ gives $z\simeq0.15949\ \mathrm{V}$ ($d\simeq0.95949\ \mathrm{V}$), and $(0.9560\ \mathrm{mA/V^2})V_Y^2+(2.38504\ \mathrm{mA/V})V_Y-1.85856\ \mathrm{mA}=0$ gives $(V_X,V_Y)\simeq(1.5829,0.6235)\ \mathrm{V}$ (both $M_1$ and $M_4$ in triode).
- Rail limit $V_X=V_{DD}=3\ \mathrm{V}$ at $I_{REF}=7.0886\ \mathrm{mA}$.

Both models are plotted below over the full rail-bounded range and the low-current transition region.

![Formula-based voltage curves with Table 2.1 CLM and lambda=0 limit](/q/R257/solution-voltages.svg)
