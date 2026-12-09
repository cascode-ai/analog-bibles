# Detailed solution - R183

### Bias and current equations

Let $X$ and $Y$ denote the left and right outputs, $V_{out}=V_X-V_Y$, and $P$ the common input-pair source node. Adopt the complementary differential sweep $V_{in2}=V_{DD}-V_{in1}$ ($0\le V_{in1}\le V_{DD}$), which holds the input common-mode voltage at $V_{DD}/2$ and varies $\Delta V=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. Interchanging the inputs interchanges the output solutions, so it suffices to solve the left half of the sweep and reflect the results through $(V_{DD}/2,0)$. Use the ideal square-law model ($\lambda=0$, $\gamma=0$) for the large-signal DC branches, then compare with finite $r_O$ in the small-signal section.

Define $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$ and $\beta_5=\mu_nC_{ox}(W/L)_5$. Set $u_5=V_{b1}-V_{THN}$ and $B=V_{b2}+|V_{THP}|$. For an on device with overdrive $u$, the magnitude of the saturation current is $I=\beta u^2/2$ for drain-to-source magnitude at least $u$. For smaller drain-to-source magnitude $d$ the triode current is $\beta(ud-d^2/2)$, which inverts to

$$d(u,I,\beta)=u-\sqrt{u^2-2I/\beta}.$$

Each PMOS source resistor carries its own branch current. At current $I$ the source voltage is $V_S=V_{DD}-IR_1$, so the PMOS overdrive is $V_S-B$. Thus the saturated load current solves $I_P=\beta_p(V_{DD}-I_PR_1-B)^2/2$ with positive overdrive, and the PMOS saturates for output voltage at or below $B$. The tail saturation current is $I_{SS}=\beta_5u_5^2/2$. KCL imposes $I_{D3}=I_{D1}$, $I_{D4}=I_{D2}$ and $I_{D5}=I_{D1}+I_{D2}$.

For the plotted nominal example, take illustrative supply and threshold values $V_{DD}=3\ \mathrm{V}$, $V_{THN}=0.7\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$ (with $\lambda=0$, $\gamma=0$), and choose $V_{b1}=1.0\ \mathrm{V}$, $V_{b2}=1.4\ \mathrm{V}$, $R_1=R_2=5\ \mathrm{k\Omega}$, $\beta_n=2\ \mathrm{mA/V^2}$, $\beta_p=(20/9)\ \mathrm{mA/V^2}$ and $\beta_5=(40/9)\ \mathrm{mA/V^2}$. Then $u_5=0.30\ \mathrm{V}$, $I_{SS}=0.20\ \mathrm{mA}$ and $B=2.2\ \mathrm{V}$. Substituting $I_P=0.10\ \mathrm{mA}$ gives $V_S=2.50\ \mathrm{V}$ and $\beta_p(0.30\ \mathrm{V})^2/2=0.10\ \mathrm{mA}$, so $2I_P=I_{SS}$ exactly.

### From cutoff to tail saturation

At low $V_{in1}$, $M_1$ is off. The conductively biased $M_3$ carries zero current only at $V_X=V_{DD}$. The right PMOS is saturated and supplies $I_P$. Both $M_5$ and $M_2$ are in triode, giving

$$V_P=d(u_5,I_P,\beta_5),\qquad V_Y=V_P+d(V_{in2}-V_P-V_{THN},I_P,\beta_n).$$

At $V_{in1}=0$, $V_P=0.08787\ \mathrm{V}$ and $V_Y=0.11059\ \mathrm{V}$, giving $V_{out}=+2.8894\ \mathrm{V}$. The $M_5$ and $M_2$ drain-source voltages are below their overdrives, and $V_Y<B$. The branch remains slightly sloped because $V_{in2}$ falls, increasing the drain-source voltage that $M_2$ needs to pass $I_P$. The cutoff boundary is $V_{in1}=V_{THN}+V_P=0.78787\ \mathrm{V}$.

After $M_1$ turns on, its high drain voltage keeps it saturated, while $M_3$ goes through triode. With $M_4$ still saturated and $M_2$ still in triode, solve

$$
\frac{\beta_n}{2}(V_{in1}-V_P-V_{THN})^2+I_P
=\beta_5(u_5V_P-V_P^2/2).
$$

Use the root with $0<V_P<u_5$ and $V_{in1}>V_P+V_{THN}$. The left PMOS has source voltage $V_S=V_{DD}-R_1 I_{D1}$ and $V_X=V_S-d(V_S-B,I_{D1},\beta_p)$. The right output still follows the triode expression above. For $V_{in1}=1.00\ \mathrm{V}$, this gives $V_P=0.12383\ \mathrm{V}$, $I_{D1}=0.03103\ \mathrm{mA}$, $V_X=2.82279\ \mathrm{V}$ and $V_Y=0.16714\ \mathrm{V}$. Here $V_X>B$, $V_Y<B$ and $V_X>V_{in1}-V_{THN}$, consistent with the assumed regions.

The tail first reaches saturation at $V_P=u_5$, so $I_{D1}=I_P$ there. The corresponding input is $V_{THN}+u_5+\sqrt{2I_P/\beta_n}=1.31623\ \mathrm{V}$. At this boundary the preceding branch reaches $V_X=B$ and $V_{out}=1.82248\ \mathrm{V}$.

### Admissible voltages near balance

For $1.31623\ \mathrm{V}\le V_{in1}<1.5\ \mathrm{V}$ in the example, both loads and the tail can supply their saturated currents. The weaker input transistor $M_1$ is saturated at $I_P$, so $V_P=V_{in1}-V_{THN}-\sqrt{2I_P/\beta_n}$. The stronger $M_2$ passes the same current in triode. Its overdrive exceeds $\sqrt{2I_P/\beta_n}$ until balance, so it still follows the same triode equation for $V_Y$. Here $V_P\ge u_5$ and $V_Y<B$ throughout. The model allows any $V_X$ that satisfies both saturation inequalities,

$$V_{in1}-V_{THN}\le V_X\le B.$$

For example, at $1.40\ \mathrm{V}$, $V_P=0.38377\ \mathrm{V}$, $V_Y=0.49197\ \mathrm{V}$ and $0.700\le V_X\le 2.200\ \mathrm{V}$. Thus $0.20803\le V_{out}\le 1.70803\ \mathrm{V}$. The sketch takes $V_X=B$ as one admissible upper edge and shades the remaining range. At equal inputs, both outputs can independently lie in $[0.8,2.2]\ \mathrm{V}$ in this example. The dashed vertical segment represents the resulting $[-1.4,+1.4]\ \mathrm{V}$ range. Its marked midpoint represents the symmetric solution $V_{out}=0$.

![Example differential transfer with the ideal model's admissible band](/q/R183/solution-vout.svg)

### Small-signal gain and other biases

With finite output resistances and a symmetric saturated operating point, the common source node is at AC ground for differential drive.

<!-- diagram: diagram-01.cir -->

Each PMOS source resistor raises the effective load resistance to $R_1+r_{O3}(1+g_{m3}R_1)$, so the half-circuit resistance is $R_{\mathrm{out}}=r_{O1}\parallel[R_1+r_{O3}(1+g_{m3}R_1)]$. The left perturbation is $-g_{m1}R_{\mathrm{out}}\Delta v/2$, where $\Delta v$ is the differential input perturbation, and the right is its negative. The differential-input gain is $-g_{m1}R_{\mathrm{out}}$ and the $V_{in1}$ sweep doubles it. In the ideal model both output resistances are infinite, producing the singular baseline illustrated by the shaded band.

If $2I_P>I_{SS}$ and the tail is saturated near balance, the loads must deliver less than $I_P$ and enter triode, giving a finite load resistance. If even $I_P>I_{SS}$ at an end with one input device off and the tail still saturated, the active load supplies $I_{SS}$ in triode, and the end magnitude is $I_{SS}R_1+V_{SD}$ of that PMOS branch. If $2I_P<I_{SS}$ and the loads are saturated near balance, the tail must carry $2I_P$ in triode. The input pair also enters triode if its saturated current at that source voltage exceeds $I_P$ per side. The actual regions and transition then follow from the same KCL and device laws.
