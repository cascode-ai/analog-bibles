# Detailed solution - R184

### Differential response

Let $X$ and $Y$ denote the left and right outputs, $P$ the common input-pair source, and $V_{in}=V_{in1}=V_{in2}$ the common input. It varies from $0$ to $V_{DD}$.


There is no resistor between $X$ and $Y$. The output-node equations are $I_{D3}=I_{D1}$ and $I_{D4}=I_{D2}$, and the tail-node equation is $I_{D1}+I_{D2}=I_{D5}$. For a symmetric solution the two output equations are identical, so $I_{D1}=I_{D2}=I_{D5}/2$ and $V_X=V_Y$. This is the response to the common input on the symmetric branch.

At a fixed $V_P$ the NMOS current is nondecreasing in its drain voltage, and the PMOS load current is nonincreasing. The PMOS source resistor reinforces this monotonicity: a larger current lowers its source voltage, reducing both its gate overdrive and its source-drain voltage for a given drain voltage. When the branch current balance fixes a unique drain voltage, the two identical branches therefore have the same voltage. If both transistors in each branch saturate at the same current with $\lambda=0$, each output can independently take any voltage in the overlap of the saturation ranges. Symmetric initial conditions select the plotted response. A finite positive differential output conductance at a matched operating point removes this ideal ambiguity.


The plotted differential output is $V_X-V_Y=0$ throughout.

![Differential output against common input](/q/R184/solution-vout.svg)

### Common output level as a check

When the input pair is off, an on-biased PMOS carries zero current only with zero source-drain voltage. Its source is then at $V_{DD}$, so both outputs are at $V_{DD}$. Once the input pair conducts, each branch of the symmetric solution carries $I=I_{D5}/2$. While the input pair is saturated and the tail transistor is in triode, solve

$$
I=\tfrac12\beta_n(V_{in}-V_P-V_{THN})^2,\qquad 2I=\beta_5(u_5V_P-V_P^2/2),
$$
where $u_5=V_{b1}-V_{THN}$, $\beta_n=\mu_n C_{ox}(W/L)_{1,2}$ and $\beta_5=\mu_n C_{ox}(W/L)_5$. If the PMOS load is in triode, its current is $\beta_p(u_p V_{SD}-V_{SD}^2/2)$, with $\beta_p=\mu_p C_{ox}(W/L)_{3,4}$. Solving for the lower root gives

$$V_{\mathrm{node}}=V_S-\big[u_p-\sqrt{u_p^2-2I/\beta_p}\big],\qquad V_S=V_{DD}-IR_s,\quad u_p=V_S-B,\quad B=V_{b2}+|V_{THP}|.$$

Here $R_s=R_1=R_2$. For an illustrative example using the square-law model ($\lambda=0$, $\gamma=0$) with $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, and $|V_{THP}|=0.8\ \mathrm{V}$, take $V_{b1}=1\ \mathrm{V}$, $\beta_n=2\ \mathrm{mA/V^2}$, $\beta_5=(40/9)\ \mathrm{mA/V^2}$ and $\beta_p=(20/9)\ \mathrm{mA/V^2}$. At $V_{in}=1.00\ \mathrm{V}$ the two current equations yield $V_P=0.08236\ \mathrm{V}$ and $I=0.04737\ \mathrm{mA}$. With $V_{b2}=1.4\ \mathrm{V}$ and $R_s=5\ \mathrm{k\Omega}$, $B=2.2\ \mathrm{V}$ and $V_S=2.7632\ \mathrm{V}$. The smaller root gives a $0.0392\ \mathrm{V}$ PMOS drop, so $V_X=V_Y=2.724\ \mathrm{V}$. The assumed regions hold: $V_P<u_5=0.30\ \mathrm{V}$, $V_{\mathrm{node}}>B$ and $V_{\mathrm{node}}>V_{in}-V_{THN}$.

If the tail and loads saturate with exact current balance, the common level may take any value in the interval $V_{in}-V_{THN}\le V_{\mathrm{node}}\le B$, provided the tail also has sufficient headroom. An empty interval requires a different device region. The unspecified bias and device sizes leave the common level and its region boundaries undetermined.
