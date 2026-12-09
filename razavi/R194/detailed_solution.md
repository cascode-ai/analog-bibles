# Detailed solution - R194

### Differential response from the folding nodes

Let $F_1$ join $M_1$, $M_3$ and the right cascode $M_6$, and let $F_2$ join $M_2$, $M_4$ and the left cascode $M_5$. The common PMOS source is $S$. For $V_{in}=V_{in1}=V_{in2}$, the two branches are matched and obey the same node equations. Retaining the actual sink currents,
$$
I_{D6}=I_{D3}-I_{D1},\quad I_{D5}=I_{D4}-I_{D2},\qquad
V_{out}=R_D(I_{D6}-I_{D5}).
$$

On the symmetric solution $I_{D1}=I_{D2}$ and $I_{D3}=I_{D4}$, so $I_{D5}=I_{D6}$ and $V_{out}=0$. In the usual saturated-sink case, both sinks draw $I_N$, giving $V_{out}=R_D(I_{D2}-I_{D1})$ directly. The two outputs move together even as the tail or cascode currents vary, so the differential output along the symmetric solution remains zero for $0\le V_{in}\le V_{DD}$.

![Zero differential output for the entire equal-input sweep](/q/R194/solution-vout.svg)

### Check the common output level

For this common-level calculation, use the long-channel square law with channel-length modulation and body effect neglected ($\lambda=\gamma=0$). With the sinks saturated and cascodes conducting, the shared level is $V_{DD}-R_D(I_N-I_{D7}/2)$. It is constant while the tail is saturated, decreases as the tail current falls, and is $V_{DD}-R_DI_N$ after the pair switches off. For $V_{in}\ge V_{DD}-|V_{THP}|$ the pair must be off, because even $V_S=V_{DD}$ cannot give positive overdrive.

For example, take $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$, $I_{SS}=0.20\ \mathrm{mA}$, $I_N=0.30\ \mathrm{mA}$, $R_D=5\ \mathrm{k\Omega}$, $\beta_p=\mu_p C_{ox}(W/L)_{1,2}=2\ \mathrm{mA/V^2}$ and $V_{b2}=1.9\ \mathrm{V}$. Choose $\beta_7=\mu_pC_{ox}(W/L)_7=(40/9)\ \mathrm{mA/V^2}$, so $u_7=V_{DD}-V_{b2}-|V_{THP}|=0.30\ \mathrm{V}$ gives $I_{SS}=\beta_7u_7^2/2$. Let $V_{b3}=1.7\ \mathrm{V}$, $\mu_n C_{ox}(W/L)_{5,6}=4\ \mathrm{mA/V^2}$, and the sink overdrive be $0.20\ \mathrm{V}$. The latter can be achieved with $V_{b1}=0.90\ \mathrm{V}$ and $\mu_n C_{ox}(W/L)_{3,4}=15\ \mathrm{mA/V^2}$. For $I_{D7}$ from 0 to $0.20\ \mathrm{mA}$, each cascode carries $0.20$–$0.30\ \mathrm{mA}$. Using its square law, the folding voltage $V_{b3}-V_{THN}-\sqrt{2(I_N-I_{D7}/2)/(4\ \mathrm{mA/V^2})}$ stays between $0.613$ and $0.684\ \mathrm{V}$. This is above the sink's $0.20\ \mathrm{V}$ requirement and below $V_{in}+|V_{THP}|$ throughout. The minimum output, $1.50\ \mathrm{V}$, exceeds the cascode saturation boundary $V_{b3}-V_{THN}=1.00\ \mathrm{V}$.

The saturated-input square law gives $V_S=V_{in}+|V_{THP}|+\sqrt{I_{SS}/\beta_p}$ while the tail supplies $I_{SS}$. This reaches the tail's saturation boundary $V_{DD}-u_7=2.70\ \mathrm{V}$ at $V_{in}=2.70-0.80-\sqrt{0.20/2}\approx1.584\ \mathrm{V}$. Above that, while the input pair is on and saturated, write $d_7=V_{DD}-V_S$ and equate
$$
I_{D7}=\beta_7(u_7d_7-d_7^2/2)=\beta_p(V_S-V_{in}-|V_{THP}|)^2.
$$
At $V_{in}=1.80\ \mathrm{V}$, the triode root is $V_S=2.8645\ \mathrm{V}$, so $d_7=0.1355\ \mathrm{V}<u_7$, $I_{D7}\approx0.1399\ \mathrm{mA}$ and each output is about $1.850\ \mathrm{V}$. The same node equation gives $2.00\ \mathrm{V}$ with the tail saturated and $1.50\ \mathrm{V}$ with the pair off. These common-level values are illustrative. The differential plot remains zero in all three regimes.
