# Detailed solution - R193

### Folded-node current balance and sign

Adopt the complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (centered at $V_{in1}=V_{DD}/2$, with $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$), define $V_{out}=V_{\mathrm{left}}-V_{\mathrm{right}}$ (choosing $V_{\mathrm{right}}-V_{\mathrm{left}}$ mirrors the curve), and use the square-law model neglecting channel-length modulation and body effect ($\lambda=\gamma=0$). Let $I_{SS}$ denote the saturation tail current of $M_7$ and $I_N$ the saturation sink current of each NMOS $M_3,M_4$. The shared PMOS source is $S$. Let $F_1$ join $M_1$, sink $M_3$ and the source of the right cascode $M_6$. Let $F_2$ join $M_2$, sink $M_4$ and the source of the left cascode $M_5$. Currents are positive from the supply toward ground. If the sinks are saturated and each draws $I_N$, KCL and Ohm's law give
$$
I_{D6}=I_N-I_{D1},\quad I_{D5}=I_N-I_{D2},\qquad
V_{\mathrm{left}}=V_{DD}-R_DI_{D5},\quad V_{\mathrm{right}}=V_{DD}-R_DI_{D6}.
$$
Subtracting gives $V_{out}=R_D(I_{D2}-I_{D1})$. Raising $V_{in1}$ weakens PMOS $M_1$, which increases $I_{D6}$ and lowers the right output. At the same time the left output rises. Thus the differential transfer is non-inverting on this branch.

### Current steering

With a saturated tail and both inputs in saturation, define $u_i=V_S-V_{in,i}-|V_{THP}|$ and $\beta_p=\mu_pC_{ox}(W/L)_{1,2}$. Then $I_{Di}=\beta_p u_i^2/2$. Since $u_2-u_1=\Delta V=2V_{in1}-V_{DD}$ and $u_1^2+u_2^2=2I_{SS}/\beta_p$, the sum of the overdrives is $\sqrt{4I_{SS}/\beta_p-\Delta V^2}$. Hence
$$
I_{D2}-I_{D1}=\frac{\beta_p}{2}\Delta V\sqrt{4I_{SS}/\beta_p-\Delta V^2}.
$$
This applies while both overdrives are nonnegative, up to $|\Delta V|=D=\sqrt{2I_{SS}/\beta_p}$ where the weaker overdrive is zero. Beyond that, if the tail still supplies $I_{SS}$, the stronger input carries it all. Provided $I_N\ge I_{SS}$, no negative cascode current is needed, and the differential end levels are $-R_DI_{SS}$ at low $V_{in1}$ and $+R_DI_{SS}$ at high $V_{in1}$.

The current-difference derivative at zero is $g_{m1}=\sqrt{\beta_p I_{SS}}$, so the slope is $g_{m1}R_D$ versus $\Delta V$ and $2g_{m1}R_D$ versus $V_{in1}$. In the differential half circuit the saturated sink contributes no incremental current. Each folded signal current flows through its own $R_D$, giving the same gain. The slope goes to zero at $|\Delta V|=D$, so the example joins the plateaus smoothly.

### Example and headroom check

For an illustrative plot and headroom check, take $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$ (so $V_{DD}/2=1.5\ \mathrm{V}$), and $\lambda=\gamma=0$, with $\beta_p=2\ \mathrm{mA/V^2}$, $I_{SS}=0.20\ \mathrm{mA}$, $I_N=0.30\ \mathrm{mA}$ and $R_D=5\ \mathrm{k\Omega}$. The curve has plateaus at $\pm R_DI_{SS}=\pm1.00\ \mathrm{V}$, with edges $1.5\ \mathrm{V}\pm D/2$, or $1.27639$ and $1.72361\ \mathrm{V}$. At $V_{in1}=1.60\ \mathrm{V}$, the steering formula gives $I_{D2}-I_{D1}=(1\ \mathrm{mA/V^2})(0.20\ \mathrm{V})(0.60\ \mathrm{V})=0.12\ \mathrm{mA}$, so $V_{out}=0.60\ \mathrm{V}$. The centre slope on the plotted axis is $+6.325\ \mathrm{V/V}$.

For a concrete bias, choose $V_{b2}=1.90\ \mathrm{V}$ and $\mu_pC_{ox}(W/L)_7=(40/9)\ \mathrm{mA/V^2}$ to give $I_{SS}$ at $0.30\ \mathrm{V}$ overdrive. Take $V_{b1}=0.90\ \mathrm{V}$ and $\mu_nC_{ox}(W/L)_{3,4}=15\ \mathrm{mA/V^2}$ to give $I_N$ at $0.20\ \mathrm{V}$ overdrive. Choose $V_{b3}=1.70\ \mathrm{V}$ and $\beta_c=\mu_nC_{ox}(W/L)_{5,6}=4\ \mathrm{mA/V^2}$. The cascode currents range from $0.10$ to $0.30\ \mathrm{mA}$. The folding voltage of a cascode at current $I_c$ is
$$V_F=V_{b3}-V_{THN}-\sqrt{2I_c/\beta_c},$$
which gives $0.613$–$0.776\ \mathrm{V}$. It is above the sinks' saturation requirement, $0.20\ \mathrm{V}$, and below every conducting PMOS input's saturation ceiling $V_{in,i}+|V_{THP}|\ge0.80\ \mathrm{V}$. The output range is $1.50$–$2.50\ \mathrm{V}$, above the cascode saturation boundary $V_{b3}-V_{THN}=1.00\ \mathrm{V}$. The input-pair source is highest at balance, where $V_S=1.5\ \mathrm{V}+|V_{THP}|+\sqrt{I_{SS}/\beta_p}=2.616\ \mathrm{V}$, below the tail saturation ceiling $V_{b2}+|V_{THP}|=2.70\ \mathrm{V}$. These checks hold for the illustrated sweep.

![Differential transfer computed from the PMOS steering law](/q/R193/solution-vout.svg)

### If the sink current is smaller

If $I_{SS}/2<I_N<I_{SS}$ and the central region satisfies the saturation conditions, the first cascode reaches zero current when the stronger input current equals $I_N$. At that point $|V_{out}|=R_D(2I_N-I_{SS})$. The subsequent branch requires a new current balance. If the stronger cascode cuts off, its sink stays at $I_N$ and its input supplies $I_N$. As the weaker input turns off, the tail current has to fall below $I_{SS}$. The end level reaches $\pm R_DI_N$ if one cascode is off and the other carries $I_N$.

If $I_{SS}>2I_N$, two saturated sinks cannot absorb the nominal tail current at balance with nonnegative cascode currents. With the tail in triode, a region with both cascodes off and both outputs at $V_{DD}$ can occur if both input branches supply $I_N$ with adequate headroom. The extent of that region and the subsequent slope require the actual bias and sizes. If a sink leaves saturation, replace $I_N$ in its node equation by its actual drain current.
