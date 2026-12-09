# Detailed solution - R186

### Differential response

Let $X$ and $Y$ denote the left and right outputs, $P$ the common input-pair source, and $V_{in}=V_{in1}=V_{in2}$ the common input. It varies from $0$ to $V_{DD}$.


Let $I_R=(V_X-V_Y)/R_1$ flow from $X$ to $Y$. The output-node equations are

$$
I_{D3}=I_{D1}+I_R,\qquad I_{D4}=I_{D2}-I_R,\qquad
I_{D3}-I_{D4}=I_{D1}-I_{D2}+2I_R .
$$

Suppose $V_X>V_Y$. Then $I_R>0$. At fixed common $V_{GS}$, the NMOS drain current is nondecreasing in drain voltage, so $I_{D1}\ge I_{D2}$. At fixed source and gate voltages the PMOS current is nonincreasing in drain voltage, so $I_{D3}\le I_{D4}$. The last equation instead requires $I_{D3}-I_{D4}>0$. Exchanging the roles of the outputs rules out $V_Y>V_X$ as well. Thus $V_X=V_Y$ and $I_R=0$ in every region, including when both load currents are ideal constants.


The plotted differential output is $V_X-V_Y=0$ throughout.

![Differential output against common input](/q/R186/solution-vout.svg)

### Common output level as a check

When the input pair is off, an on-biased PMOS carries zero current only with zero source-drain voltage. Its source is then at $V_{DD}$, so both outputs are at $V_{DD}$. Once the input pair conducts, each branch of the symmetric solution carries $I=I_{D5}/2$. While the input pair is saturated and the tail transistor is in triode, solve

$$
I=\tfrac12\beta_n(V_{in}-V_P-V_{THN})^2,\qquad 2I=\beta_5(u_5V_P-V_P^2/2),
$$
where $u_5=V_{b1}-V_{THN}$, $\beta_n=\mu_n C_{ox}(W/L)_{1,2}$ and $\beta_5=\mu_n C_{ox}(W/L)_5$. If the PMOS load is in triode, its current is $\beta_p(u_p V_{SD}-V_{SD}^2/2)$, with $\beta_p=\mu_p C_{ox}(W/L)_{3,4}$. Solving for the lower root gives

$$V_{\mathrm{node}}=V_S-\big[u_p-\sqrt{u_p^2-2I/\beta_p}\big],\qquad V_S=V_{DD},\quad u_p=V_S-B,\quad B=V_{b2}+|V_{THP}|.$$

For an illustrative square-law example ($\lambda=0$, $\gamma=0$), take $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$, $V_{b1}=1\ \mathrm{V}$, $\beta_n=2\ \mathrm{mA/V^2}$, $\beta_5=(40/9)\ \mathrm{mA/V^2}$ and $\beta_p=(20/9)\ \mathrm{mA/V^2}$. At $V_{in}=1.00\ \mathrm{V}$ the two current equations yield $V_P=0.08236\ \mathrm{V}$ and $I=0.04737\ \mathrm{mA}$. With $V_{b2}=1.9\ \mathrm{V}$, the PMOS threshold boundary is $B=2.7\ \mathrm{V}$. The smaller root gives a $0.0824\ \mathrm{V}$ PMOS drop, so $V_X=V_Y=2.918\ \mathrm{V}$. The assumed regions hold: $V_P<u_5=0.30\ \mathrm{V}$, $V_{\mathrm{node}}>B$ and $V_{\mathrm{node}}>V_{in}-V_{THN}$.

If the tail and loads saturate with exact current balance, the common level may take any value in the interval $V_{in}-V_{THN}\le V_{\mathrm{node}}\le B$, provided the tail also has sufficient headroom. An empty interval requires a different device region. The unspecified bias and device sizes leave the common level and its region boundaries undetermined.
