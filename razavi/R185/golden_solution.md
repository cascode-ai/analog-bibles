# Golden solution - R185

## Reference answer

Take $V_{out}=V_X-V_Y$ (left minus right), a complementary differential sweep $V_{in2}=V_{DD}-V_{in1}$ with common mode $V_{DD}/2$, and square-law devices with $\lambda=0$ and $\gamma=0$. Let $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, $I_{SS}$ be the saturated tail current of $M_5$, and $I_P$ be each saturated PMOS load current ($M_3,M_4$). With both PMOS loads and the tail saturated, $2I_P=I_{SS}$. The output is an inverting S-curve centred at $V_{in1}=V_{DD}/2$. Let $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$ and $D=\sqrt{2I_{SS}/\beta_n}$. While both inputs conduct in saturation,

$$
V_{out}=-\frac{R_1}{2}(I_{D1}-I_{D2})
=-\frac{\beta_n R_1}{4}\Delta V\sqrt{4I_{SS}/\beta_n-\Delta V^2}.
$$

The centre slope is $-g_{m1}R_1/2$ with respect to $\Delta V$, and $-g_{m1}R_1$ with respect to the plotted $V_{in1}$, where $g_{m1}=\sqrt{\beta_n I_{SS}}$ (if $\lambda\neq 0$, the centre slope becomes $-g_{m1}(R_1/2\parallel r_{O1}\parallel r_{O3})$ and $r_O$ sets the output common-mode level). With sufficient headroom, $V_{out}$ is $+I_{SS}R_1/2$ for $\Delta V\le-D$ and $-I_{SS}R_1/2$ for $\Delta V\ge D$. If a load or the tail leaves saturation, the corresponding operating regions determine the levels.

![Differential transfer for an example with enough headroom](/q/R185/solution-vout.svg)

## Grading notes

- +2: Inverting S-curve with plateaus at $\pm I_{SS}R_1/2$ or a stated headroom limit, and central slope $-g_{m1}R_1/2$ per volt of differential input.
- +1: Correct shape with a factor-of-two error in level or slope.
- 0: Correct shape with both the levels and slope missing.
- -2 (asserted as fact): Gives near-rail swing by treating the loads as uncoupled ideal current sources, gives a non-inverting curve under the defined polarity $V_{out}=V_X-V_Y$, or omits the effect of $R_1$.
