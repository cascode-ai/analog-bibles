# Detailed solution - R180

### Current budget and load voltages

Let $X$ and $Y$ be the left and right outputs and $P$ the common NMOS source node. The swing considered here ends when either diode-connected load first reaches cutoff. Assume standard CMOS bulk ties (NMOS bulks at ground, PMOS bulks at $V_{DD}$) and follow the standard DC swing hand-analysis model ($\lambda=0$). From Table 2.1 ($t_{ox}=9\times 10^{-9}\ \mathrm{m}$, $\varepsilon_{ox}=3.9\varepsilon_0\approx 3.45\times 10^{-11}\ \mathrm{F/m}$, $U_{On}=350\ \mathrm{cm^2/V/s}$, $U_{Op}=100\ \mathrm{cm^2/V/s}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, and $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$. With $\beta_{n,p}=\mu_{n,p}C_{ox}(W/L)$ and $W/L=50/0.5=100$, these yield $\beta_n=13.4\ \mathrm{mA/V^2}$ and $\beta_p=3.84\ \mathrm{mA/V^2}$.

While the PMOS current sources are saturated, each delivers $I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA}$. If the tail source delivers $I_{SS}$, the input currents can be written $I_{D1,2}=I_{SS}/2\pm\Delta$, where $\Delta$ is the current steered from right to left. KCL gives

$$
I_{D3}=I_{SS}/2-I_{D5}+\Delta=0.10\ \mathrm{mA}+\Delta,\qquad
I_{D4}=I_{SS}/2-I_{D6}-\Delta=0.10\ \mathrm{mA}-\Delta.
$$

A conducting diode-connected PMOS satisfies $I_D=\tfrac12\beta_p(V_{DD}-V_{\mathrm{node}}-|V_{THP}|)^2$, with $V_{\mathrm{node}}<V_{DD}-|V_{THP}|$. Solving for each output gives

$$
V_X=V_{DD}-|V_{THP}|-\sqrt{\frac{2 I_{D3}}{\beta_p}},\qquad
V_Y=V_{DD}-|V_{THP}|-\sqrt{\frac{2 I_{D4}}{\beta_p}}.
$$

At balance each diode carries $0.10\ \mathrm{mA}$, giving $V_X=V_Y\approx 1.972\ \mathrm{V}$. As $\Delta$ increases, $V_X$ falls and $V_Y$ rises. The output difference is most negative at the end of this branch, $\Delta=0.10\ \mathrm{mA}$, where $I_{D3}=0.20\ \mathrm{mA}$ and $I_{D4}=0$:

$$
V_Y=V_{DD}-|V_{THP}|=2.200\ \mathrm{V},\qquad
V_X=V_Y-\sqrt{\frac{2(0.20\ \mathrm{mA})}{3.84\ \mathrm{mA/V^2}}}=1.877\ \mathrm{V}.
$$

Swapping the two sides reverses the sign of the difference. The peak magnitude is therefore $0.323\ \mathrm{V}$ and the peak-to-peak swing is about $0.645\ \mathrm{V}$. If Table 2.1 channel-length modulation ($\lambda_p=0.2\ \mathrm{V^{-1}}$) is retained in the DC diode/current-source equations, the balanced level rises slightly to about $1.99\ \mathrm{V}$ and the cutoff endpoint $V_X$ rises to about $1.90$–$1.91\ \mathrm{V}$, giving a peak-to-peak differential swing of about $0.585$–$0.596\ \mathrm{V}$.

### Check the device regions at the swing limit

Use the lowest balanced input common-mode bias and hold it fixed while steering. For either NMOS, body effect gives

$$
V_{THN}(V_P)=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right).
$$

In saturation the input gate voltage is $V_{in,i}=V_P+V_{THN}(V_P)+\sqrt{2I_{Di}/\beta_n}$ for $i=1,2$. At balance the minimum allowed $V_P$ is $0.400\ \mathrm{V}$, giving $V_{THN}=0.786\ \mathrm{V}$ and

$$
V_{in,CM}=V_P+V_{THN}(V_P)+\sqrt{\frac{2(I_{SS}/2)}{\beta_n}}
\approx 0.400\ \mathrm{V}+0.786\ \mathrm{V}+0.273\ \mathrm{V}=1.459\ \mathrm{V}.
$$

At the endpoint, average the two gate-voltage equations with $I_{D1}=0.60\ \mathrm{mA}$ and $I_{D2}=0.40\ \mathrm{mA}$:

$$
V_{in,CM}=V_P+V_{THN}(V_P)+
\frac{\sqrt{2I_{D1}/\beta_n}+\sqrt{2I_{D2}/\beta_n}}{2}.
$$

The last term is about $0.272\ \mathrm{V}$. Solving with the unrounded balanced bias gives $V_P\approx 0.4012\ \mathrm{V}$. As $|\Delta|$ increases, the average of the two overdrives decreases, so the monotone function $V_P+V_{THN}(V_P)$ increases. Tail headroom is therefore at least $0.4\ \mathrm{V}$ throughout the range. The strongest NMOS saturation requirement is $V_{\mathrm{node}}\ge V_P+\sqrt{2I_{D1}/\beta_n}\approx 0.7004\ \mathrm{V}$ at this endpoint. Even the lower output, $1.877\ \mathrm{V}$, clears it.

The PMOS current sources require $V_{DD}-V_{\mathrm{node}}\ge\sqrt{2I_{D5}/\beta_p}\approx 0.456\ \mathrm{V}$, giving an upper bound of $2.544\ \mathrm{V}$. Both outputs are at or below $2.200\ \mathrm{V}$ on the evaluated branch.

### Beyond diode cutoff

At exactly $I_{D2}=0.40\ \mathrm{mA}$, the ideal model permits $V_Y$ anywhere between the diode cutoff voltage and the $M_6$ saturation boundary. Both currents remain equal over that interval. Below $0.40\ \mathrm{mA}$, $M_6$ must enter triode so that it can supply the smaller current. This change of branch produces a jump in the ideal transfer characteristic. The reported swing is measured on the branch with both diode loads conducting, up to its limiting endpoints.
