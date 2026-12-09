# Detailed solution - R192

### Differential response

Let $X$ and $Y$ be the left and right outputs, $P$ the common NMOS source and $V_{in}=V_{in1}=V_{in2}$. The common input sweeps from 0 to $V_{DD}$. The node equations are $I_{D1}=I_{D3}+I_{D5}$, $I_{D2}=I_{D4}+I_{D6}$, and $I_{D1}+I_{D2}=I_{D7}$. With matched devices the two node equations are identical functions of their own node voltage at a given $V_P$. The symmetric solution has $I_{D1}=I_{D2}=I_{D7}/2$, $V_X=V_Y$, and therefore $V_{out}=0\ \mathrm{V}$ through the sweep.

The load current is nonincreasing with output voltage, whereas each NMOS current at fixed $V_P$ is nondecreasing. Any unique node-voltage solution is shared by both outputs. The ideal model can leave an interval of voltages at a bias where both the load and the input transistor supply constant and equal currents. In the absence of an output-to-output connection, symmetry gives the common-input response, while the individual DC solutions at that bias may be nonunique.

![Zero differential output on the symmetric branch](/q/R192/solution-vout.svg)

### Check the common output level

For this common-level calculation, use the long-channel square law with channel-length modulation and body effect neglected ($\lambda=\gamma=0$). Write $I=I_{D7}/2$ and let $V$ denote either output along the symmetric branch. Define $B_D=V_{DD}-|V_{THP}|$, $B_P=V_{b1}+|V_{THP}|$, $u=V_{DD}-B_P>0$ and $\beta_5=\mu_pC_{ox}(W/L)_{5,6}$. The above load equation consists of diode current $\beta_p\max(B_D-V,0)^2/2$, with $\beta_p=\mu_pC_{ox}(W/L)_{3,4}$, plus the PMOS-source current. This second term is $I_P=\beta_5u^2/2$ for $V\le B_P$ and $\beta_5[u(V_{DD}-V)-(V_{DD}-V)^2/2]$ in triode.

For $B_P\ge B_D$ the common output follows these regions:

- At $I=0$, the biased PMOS has zero drop at $V=V_{DD}$. For $0<I<I_P$, the diode is off, and the triode equation gives $V=B_P+\sqrt{u^2-2I/\beta_5}$.
- At $I=I_P$, the load can support $B_D\le V\le B_P$. If the input NMOS is saturated across that interval, the output voltage is undetermined there even though the current is set.
- At $I>I_P$, the PMOS source supplies $I_P$ and the diode supplies the rest. Inverting its square law gives $V=B_D-\sqrt{2(I-I_P)/\beta_p}$. If $M_7$ saturates and $I_{SS}/2>I_P$, substitute $I=I_{SS}/2$ for the resulting common level.

For example, take $V_{DD}=3\ \mathrm{V}$, $|V_{THP}|=0.8\ \mathrm{V}$ and $V_{b1}=1.43\ \mathrm{V}$, giving $B_P=2.23\ \mathrm{V}$, $B_D=2.20\ \mathrm{V}$ and $u=0.77\ \mathrm{V}$. With $\beta_5=2(0.40\ \mathrm{mA})/(0.77\ \mathrm{V})^2$, the first formula gives $V=2.23\ \mathrm{V}+\sqrt{(0.77\ \mathrm{V})^2-2(0.20\ \mathrm{mA})/\beta_5}=2.774\ \mathrm{V}$ at $I=0.20\ \mathrm{mA}$. This is above $B_P=2.23\ \mathrm{V}$, confirming triode and diode cutoff. With $I_{SS}=1.00\ \mathrm{mA}$ and $\beta_p=3.84\ \mathrm{mA/V^2}$, the saturated-tail formula gives $V=2.2\ \mathrm{V}-\sqrt{2(0.50-0.40)\ \mathrm{mA}/(3.84\ \mathrm{mA/V^2})}=1.972\ \mathrm{V}$, below both thresholds. These are conditional common levels. The actual current $I$ and the input voltages of the region changes depend on bias, size and headroom.
