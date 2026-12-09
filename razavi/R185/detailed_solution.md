# Detailed solution - R185

### Bias and output-node equations

Let $X$ and $Y$ be the left and right outputs, $V_{out}=V_X-V_Y$, and $P$ the input pair's common source. Take $I_R=(V_X-V_Y)/R_1$ as positive from left to right. Use the square-law model with $\lambda=0$ and $\gamma=0$, and take a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ so the input common mode stays at $V_{DD}/2$ and $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ sweeps from $-V_{DD}$ to $+V_{DD}$. Let $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$.

The load and tail currents in saturation are
$$
I_P=\tfrac12\beta_p(V_{DD}-V_{b2}-|V_{THP}|)^2,\qquad
I_{SS}=\tfrac12\beta_5(V_{b1}-V_{THN})^2,
$$
where $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$ and $\beta_5=\mu_nC_{ox}(W/L)_5$. The overdrives must be positive. With both loads saturated, KCL gives $I_P=I_{D1}+I_R$ and $I_P+I_R=I_{D2}$. Their sum gives $I_{D1}+I_{D2}=2I_P$, so a saturated tail requires $2I_P=I_{SS}$. Their difference yields

$$V_{out}=R_1 I_R=-\tfrac12R_1(I_{D1}-I_{D2}).$$

### Current steering and transfer curve

While both input devices conduct in saturation, let their overdrives be $u_i=V_{in,i}-V_P-V_{THN}$. Since $I_{Di}=\beta_n u_i^2/2$,

$$u_1-u_2=\Delta V,\qquad u_1^2+u_2^2=2I_{SS}/\beta_n.$$

Solve for $u_1+u_2$ and use $u_1^2-u_2^2=(u_1-u_2)(u_1+u_2)$:

$$
I_{D1}-I_{D2}=\tfrac12\beta_n\Delta V\sqrt{4I_{SS}/\beta_n-\Delta V^2}.
$$

Setting the weaker input's overdrive to zero yields $|\Delta V|=D=\sqrt{2I_{SS}/\beta_n}$. Outside this window, if the saturated tail current can be maintained, all of $I_{SS}$ flows on one side. For low $V_{in1}$, $M_1$ is off and the entire left load current flows through $R_1$ to the right output, giving $V_{out}=+I_{SS}R_1/2$. On the other end the same current flows leftward, giving $-I_{SS}R_1/2$. Exchanging the two inputs is equivalent to reflecting the curve through $(V_{DD}/2,0)$.

For $z=\Delta V/D$ in $[-1,1]$, the transition is $V_{out}=-(I_{SS}R_1/2)z\sqrt{2-z^2}$. Its derivative with respect to $z$ vanishes at either boundary, so the transition joins each plateau continuously and with zero slope. At balance, the derivative of the current difference with respect to $\Delta V$ is $g_{m1}=\sqrt{\beta_n I_{SS}}$. Hence the gain per volt of $\Delta V$ is $-g_{m1}R_1/2$ and the slope per volt of $V_{in1}$ is $-g_{m1}R_1$.

<!-- diagram: diagram-01.cir -->

The small-signal half circuit confirms the factor of two: the midpoint of $R_1$ is at AC ground for differential drive, so each side sees $R_1/2$ (if $\lambda\neq 0$, each side sees $R_1/2\parallel r_{O1}\parallel r_{O3}$ and the output common-mode level is determined by the finite output resistances).

### Numerical example and headroom

Take illustrative parameters $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$ ($\lambda=0$, $\gamma=0$), $\beta_n=2\ \mathrm{mA/V^2}$, $R_1=10\ \mathrm{k\Omega}$, $V_{b1}=1.0\ \mathrm{V}$, $V_{b2}=1.9\ \mathrm{V}$, $\beta_5=(40/9)\ \mathrm{mA/V^2}$ and $\beta_p=(20/9)\ \mathrm{mA/V^2}$. The current formulas give $I_{SS}=0.20\ \mathrm{mA}$ and $I_P=0.10\ \mathrm{mA}$. The plateau magnitude is $(0.20\ \mathrm{mA})(10\ \mathrm{k\Omega})/2=1.00\ \mathrm{V}$. With $D=0.44721\ \mathrm{V}$, the steering boundaries $V_{DD}/2\pm D/2=1.5\ \mathrm{V}\pm D/2$ are $1.27639$ and $1.72361\ \mathrm{V}$. For example, $V_{in1}=1.40\ \mathrm{V}$ gives $z=-0.44721$ and $V_{out}=0.600\ \mathrm{V}$. The centre slope on the plotted axis is $-(10\ \mathrm{k\Omega})\sqrt{(2\ \mathrm{mA/V^2})(0.20\ \mathrm{mA})}=-6.325\ \mathrm{V/V}$.

The resistor fixes the output difference. To check feasibility, pick a common output level of $1.90\ \mathrm{V}$ for the example. The nodes stay between $1.40$ and $2.40\ \mathrm{V}$, below the PMOS saturation ceiling $V_{b2}+|V_{THP}|=2.70\ \mathrm{V}$. During the transition both drains exceed the strongest NMOS saturation requirement $1.72361\ \mathrm{V}-V_{THN}=1.02361\ \mathrm{V}$. Also
$$
V_P=\frac{V_{DD}}{2}-V_{THN}-\tfrac12\sqrt{4I_{SS}/\beta_n-\Delta V^2}
\ge 0.48377\ \mathrm{V}>V_{b1}-V_{THN}.
$$
On each plateau the conducting input's drain is fixed at $1.40\ \mathrm{V}$. Its source voltage increases as its gate rises at fixed current and drain voltage. In saturation this follows from $V_P=V_{in,i}-V_{THN}-\sqrt{2I_{SS}/\beta_n}$. In triode it follows from
$$
V_P=V_{in,i}-V_{THN}-\sqrt{(V_{in,i}-V_{THN}-V_{\mathrm{drain},i})^2+2I_{SS}/\beta_n}.
$$
Thus entering triode on a plateau is consistent with the same tail current. At the extreme active gate voltage of $3.0\ \mathrm{V}$, this gives $V_P=1.295\ \mathrm{V}$, still above the $0.30\ \mathrm{V}$ tail requirement.

![Example differential transfer computed from the steering law](/q/R185/solution-vout.svg)

The chosen common level is only one admissible operating path. If the bias currents fail to match or the headroom inequalities cannot be met, use the actual PMOS and tail currents in the node equations and apply the appropriate device regions. The specified circuit does not determine a universal clipping level.
