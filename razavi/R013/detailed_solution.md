# Detailed solution - R013

**Approach:** Use source-node KCL to find the floating source voltage. Distinguish intrinsic transconductance from the slope of the swept drain current.

### Model and node equation

Assume a long-channel square-law device with $\lambda=0.1\,\mathrm{V}^{-1}$, an ideal current sink, and negligible junction currents. Define $\beta=\mu_n C_{ox}W/L$, source voltage $V_S$, and overdrive $V_{ov}=V_{GS}-V_{TH}$. The body-effect law is

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

Here $V_{GS}=2\,\mathrm V-V_S$, $V_{DS}=V_X-V_S$, $V_{SB}=V_S$; $V_{TH0}=0.7\,\mathrm V$, $\gamma=0.45\,\mathrm{V^{1/2}}$, and $2|\phi_F|=0.9\,\mathrm V$. Since $R_1$ connects drain to source,

$$I_X+\frac{V_X-V_S}{R_1}=I_1,\qquad
I_X=\begin{cases}
\beta(V_{ov}V_{DS}-V_{DS}^2/2)(1+\lambda V_{DS}),&0\le V_{DS}<V_{ov},\\
\beta V_{ov}^2(1+\lambda V_{DS})/2,&V_{DS}\ge V_{ov}>0,\\
0,&V_{ov}\le0.
\end{cases}$$

These equations determine the curves for specified $R_1,I_1,\beta$ within the model's valid range.

### Region boundaries

At $V_X=0$, KCL requires $V_S<0$. The channel-only model gives triode operation and $0<I_X<I_1$; it does not require that the channel carry most of $I_1$. If $V_{DS}\ll V_{ov}$, $R_{on}\simeq1/(\beta V_{ov})$ gives $I_X\simeq I_1R_1/(R_1+R_{on})$.

Saturation starts at $V_{DS}=V_{ov}$, equivalently $V_X=2\,\mathrm V-V_{TH}(V_S)$. At this boundary, KCL gives

$$\frac{\beta}{2}u_B^2(1+\lambda u_B)+\frac{u_B}{R_1}=I_1,\qquad
u_B=V_{ov,B}=V_{DS,B}>0.$$

Then solve $2\,\mathrm V-V_S-V_{TH}(V_S)=u_B$ for the boundary source voltage. Saturation requires the drain voltage to be at least the gate voltage minus threshold.

At cutoff, solve $2\,\mathrm V-V_{S,off}=V_{TH}(V_{S,off})$ with the given body-effect data:

$$V_{S,off}=1.0918\,\mathrm V,\qquad V_{X,off}=1.0918\,\mathrm V+I_1R_1.$$

Above this point $I_X=g_m=0$ and $V_S=V_X-I_1R_1$. Cutoff appears in the 0–3 V sweep only if $I_1R_1\le1.9082\,\mathrm V$.

### Current slope and intrinsic transconductance

Define $G_1=1/R_1$, $g_m=\partial I_X/\partial V_{GS}$ at fixed $V_{DS},V_{BS}$, $g_{mb}=\partial I_X/\partial V_{BS}$, and $g_{ds}=\partial I_X/\partial V_{DS}$. Differentiating KCL at fixed gate and bulk gives

$$[g_{ds}+G_1](dV_X-dV_S)-(g_m+g_{mb})dV_S=0,$$

$$\frac{dI_X}{dV_X}=-\frac{G_1(g_m+g_{mb})}{g_m+g_{mb}+g_{ds}+G_1}<0.$$

Thus $I_X$ decreases while the channel conducts and approaches zero tangentially at cutoff. The requested $g_m$ is not $dI_X/dV_X$:

$$g_m=\begin{cases}\beta V_{DS}(1+\lambda V_{DS}),&\text{triode},\\\beta V_{ov}(1+\lambda V_{DS}),&\text{saturation},\\0,&\text{cutoff}.\end{cases}$$

Drain voltage grows in triode, so transconductance rises. In saturation, $g_{ds,B}\le G_1$ gives decrease from the boundary; otherwise it rises to an interior peak at $g_{ds}=G_1$, or to the sweep endpoint if the sweep ends earlier.

$$F=1+\lambda V_{DS},\quad \eta=\frac{dV_{TH}}{dV_S},\quad
D=g_m(1+\eta)+g_{ds}+G_1,\quad G_1=\frac1{R_1},$$
$$\left.\frac{dg_m}{dV_X}\right|_{\mathrm{sat}}
=\frac{\beta(1+\eta)F(g_{ds}-G_1)}{D},\qquad g_{ds}=\frac{\beta\lambda V_{ov}^2}{2}.$$

### Computed example and model limits

Retain the example $I_1=1\,\mathrm{mA}$, $R_1=1\,\mathrm{k\Omega}$, $\beta=1\,\mathrm{mA/V^2}$. The boundary equation is $u_B^2(1+0.1u_B)/2+u_B=1$ in mA and V; its positive root is $u_B=0.72119\,\mathrm V$. Solve the body-effect relation for source voltage to get $V_X=1.19875\,\mathrm V$, $V_S=0.47756\,\mathrm V$, $I_X=0.27881\,\mathrm{mA}$ and $g_m=0.77320\,\mathrm{mS}$. Since $g_{ds}=0.02601\,\mathrm{mS}<G_1=1\,\mathrm{mS}$, this example peaks at the boundary. Cutoff remains 2.09181 V.

At $V_S=0$, insert $V_{ov}=1.3\,\mathrm V$ into current and KCL to find zero-body-bias input 0.47309 V. Lower input is gray, without an unconditional physical curve: forward junction current and sink compliance can change it. A real sink may need extra headroom even for nonnegative source voltage.

Counterexample: $I_1=0.7\,\mathrm{mA}$, $R_1=20\,\mathrm{k\Omega}$, $\beta=1\,\mathrm{mA/V^2}$ gives transition at 1.25936 V with 1.19647 mS transconductance; the maximum 1.20000 mS occurs inside saturation at 2.24532 V.

![Solution curves](/q/R013/solution-r013.svg)
