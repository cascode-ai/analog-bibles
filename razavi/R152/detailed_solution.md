# Detailed solution - R152

### Step 1 — Set up the PMOS operating point

Take all drain currents as positive magnitudes. The load resistors go to ground, so KCL gives
$$
I_{D1}=I_{D2}=\tfrac12 I_{D3},\qquad V_{out1}=V_{out2}=R_DI_{D1}.
$$
Use equal constant threshold magnitudes $V_T=|V_{THP}|$ and neglect channel-length modulation. Assume the tail gate bias satisfies $V_{DD}-V_b>V_T$. Define each overdrive $U=V_{SG}-V_T$ and each source–drain voltage $D=V_{SD}$. For device factor $\beta_j$, the current is zero for $U\le0$, is $\beta_j(UD-D^2/2)$ for $0\le D<U$, and is $\beta_j U^2/2$ for $D\ge U>0$.

<!-- diagram: diagram-01.cir -->

The tail has $U=V_{ov3}=V_{DD}-V_b-V_T$ and $D=V_{DD}-V_P$. The input pair has $U=V_P-V_{in,CM}-V_T$ and $D=V_P-R_DI_{D1}$. These expressions and KCL determine each point, including cases where the saturation intervals do not overlap.

### Step 2 — Sweep down from cutoff

For $V_{in,CM}\ge V_{DD}-V_T$, $V_P\le V_{DD}$ implies that the pair is off. The biased tail channel carries zero current at $V_{SD3}=0$, giving $V_P=V_{DD}$. Both load voltages are zero.

Just below cutoff, the low branch current makes the load voltage small, so the input pair is saturated and the tail is in triode. The equations in this region reduce to
$$
\frac{\beta_1}{2}(V_P-V_{in,CM}-V_T)^2
=\frac{\beta_3}{2}\left[V_{ov3}(V_{DD}-V_P)-\frac{(V_{DD}-V_P)^2}{2}\right] .
$$
The branch currents and load voltages rise as the input is lowered. The equation also shows that $V_{DD}-V_P$ starts quadratically in the distance below cutoff, so $V_P$ joins the off-region level with zero slope.

### Step 3 — Find the saturation boundaries

The tail reaches saturation at $V_P=V_{DD}-V_{ov3}$. Then $I_{D3}=I_{SS}=\beta_3V_{ov3}^2/2$. If the input devices are still saturated, their required $V_{SG}$ is
$$
V_{SG1,\mathrm{sat}}=V_T+\sqrt{I_{SS}/\beta_1},\qquad
V_{in,CM,\mathrm{tail}}=V_{DD}-V_{ov3}-V_{SG1,\mathrm{sat}} .
$$
With a saturated tail the currents and outputs are constant. While the input devices are also saturated, $V_P=V_{in,CM}+V_{SG1,\mathrm{sat}}$. The input saturation condition $V_P-V_{out1}\ge V_P-V_{in,CM}-V_T$ is equivalent on the plateau to
$$
V_{in,CM}\ge V_{in,CM,\mathrm{tri}}=R_DI_{SS}/2-V_T .
$$
Below this point, if the tail remains saturated, the input devices are in triode. At fixed $I_{D1}$ their current equation becomes $I_{D1}=\beta_1[(V_{out1}-V_{in,CM}-V_T)D+D^2/2]$ with $D=V_P-V_{out1}$. Solving for the positive root gives
$$
V_P=V_{in,CM}+V_T+\sqrt{(V_{out1}-V_{in,CM}-V_T)^2+I_{SS}/\beta_1}.
$$
This joins the saturated-input line at the boundary and lies above it for lower inputs. If the computed lower bound exceeds the computed tail saturation point, there is no interval with all devices saturated. In that case use the region tests and KCL in Step 1, including input triode at the tail boundary if applicable. Body-effect parameters are unspecified. If the input bulks are tied to $V_{DD}$ and body effect is included, use $V_T(V_{DD}-V_P)$ for the input devices. At cutoff $V_P=V_{DD}$, so the cutoff still uses the zero-bias threshold.

### Step 4 — Evaluate the illustrated curves

For the illustrative plot, adopt the Chapter 4 defaults $V_{DD}=3\ \mathrm{V}$ and $V_T=|V_{THP}|=0.8\ \mathrm{V}$ (so cutoff occurs at $V_{DD}-V_T=2.20\ \mathrm{V}$), and choose $V_b=1.9\ \mathrm{V}$, $\beta_1=12.5\ \mathrm{mA/V^2}$, $\beta_3\approx11.11\ \mathrm{mA/V^2}$ and $R_D=4\ \mathrm{k}\Omega$. The expressions in Step 3 give $V_{ov3}=0.30\ \mathrm{V}$, $I_{SS}=0.50\ \mathrm{mA}$, $V_{SG1,\mathrm{sat}}=1.00\ \mathrm{V}$ and $R_DI_{SS}/2=1.00\ \mathrm{V}$. Thus the tail saturates at 1.70 V and the inputs enter triode at 0.20 V on a downward sweep. At $V_{in,CM}=2.00\ \mathrm{V}$, solving Step 2 gives $V_P\approx2.929\ \mathrm{V}$, $I_{D1}\approx0.104\ \mathrm{mA}$ and $V_{out1}\approx0.417\ \mathrm{V}$. Here $V_{SD3}\approx0.071\ \mathrm{V}<0.30\ \mathrm{V}$ and $V_{SD1}\approx2.512\ \mathrm{V}>V_{SG1}-V_T\approx0.129\ \mathrm{V}$, confirming the regions. At zero input the triode expression gives $V_P\approx1.083\ \mathrm{V}$ and the load voltage is still 1.00 V.

![PMOS branch currents, source voltage, and output voltages versus common-mode input](/q/R152/solution-common-mode.svg)
