# Detailed solution - R262

### Reference-branch ramp

In Fig. 5.59(a), $M_2$ has its gate and drain tied to X and its source at $S=V_{C1}$. The source of $M_1$ is grounded, and X drives its gate. Use the square-law model with grounded bulks and negligible channel-length modulation, $\lambda\approx 0$. Write $\beta=\mu_n C_{\rm ox}(W/L)$ and let $V_{T0}=0.7\,\mathrm V$.

The MOS gates draw no current, so $I_{\rm REF}$ flows through $M_2$ into $C_1$. Using the initial voltage in the figure gives

$$
C_1\frac{dS}{dt}=I_{\rm REF},\qquad S(0)=0,\qquad S(t)=\frac{I_{\rm REF}}{C_1}t.
$$

Diode-connected $M_2$ is saturated while conducting. Its constant current sets the overdrive $u_0=\sqrt{2I_{\rm REF}/\beta}$ even though its threshold rises as its source moves. For $\Phi=0.9\,\mathrm V$ and $\gamma=0.45\,\mathrm{V}^{1/2}$,

$$
V_T(S)=V_{T0}+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi}),\qquad
V_X=S+V_T(S)+u_0.
$$

Thus $V_X(0^+)=V_{T0}+u_0$ and $dV_X/dt=[1+\gamma/(2\sqrt{\Phi+S})]I_{\rm REF}/C_1$. The slope is positive and decreases gently as $S$ rises.

### Load line and region boundary

The source of $M_1$ is grounded, so its overdrive is $u=V_X-V_{T0}$ and its drain–source voltage is $V_Y$. Set $(V_{DD}-V_Y)/R_1=I_{D1}$. The saturation trial is $Y_{\rm sat}=V_{DD}-R_1\beta u^2/2$. Use it if $Y_{\rm sat}\ge u$. At $t=0^+$ this is the condition $V_{DD}-R_1I_{\rm REF}\ge u_0$, and then the initial current is $I_{\rm REF}$. As $u$ rises, the saturation voltage falls roughly as a downward parabola in time.

The saturation boundary is $V_{DD}=u+R_1\beta u^2/2$. For $Y_{\rm sat}<u$, use the triode current. With $a=R_1\beta$, solving the quadratic and selecting $0\le V_Y<u$ gives

$$
\frac{V_{DD}-V_Y}{R_1}=\beta\left(uV_Y-\tfrac12V_Y^2\right),\qquad
V_Y=\frac{2V_{DD}}{1+au+\sqrt{(1+au)^2-2aV_{DD}}}.
$$

This root also applies at the start if the saturation test fails. At $V_Y=u$, the two current laws and their first derivatives agree, so the voltage and its slope join continuously. Deep in triode, $V_Y\ll u$ and $R_{\rm on}\approx1/(\beta u)$, giving $V_Y\approx V_{DD}/(1+a u)$ and the slow approach to zero for an ideal source.

### Example and compliance

Take $V_{DD}=3\,\mathrm V$, $\beta=2.68\,\mathrm{mA/V^2}$, $I_{\rm REF}=100\,\mu\mathrm A$, $R_1=10\,\mathrm{k\Omega}$, and $C_1=10\,\mathrm{pF}$. Then $u_0=0.27318\,\mathrm V$, $I_{\rm REF}/C_1=10\,\mathrm{V/\mu s}$, and $V_Y(0^+)=2\,\mathrm V>u_0$. The boundary equation $3\,\mathrm V=u+(13.4\,\mathrm{V^{-1}})u^2$ gives $u=0.43732\,\mathrm V$. Substituting $V_X=V_{T0}+u$ into the ramp equation gives $S=0.13356\,\mathrm V$ and $t=13.36\,\mathrm{ns}$. At $20\,\mathrm{ns}$, $V_X=1.21824\,\mathrm V$ and the triode root gives $V_Y=0.26442\,\mathrm V$.

![Time plots of Vₓ and Vᵧ](/q/R262/solution-waveforms.svg)

The ideal example crosses $V_X=3\,\mathrm V$ at $172.47\,\mathrm{ns}$ and continues. For a physical source, replace $I_{\rm REF}$ in the charging equation by its available current at $V_X$. Its compliance characteristic sets when the ramp bends and where the voltages settle. If a particular implementation ends at $V_X\approx V_{DD}$ with vanishing reference current, the above threshold relation gives $S_\infty\approx1.965\,\mathrm V$ and the triode load line gives $V_{Y,\infty}\approx0.05\,\mathrm V$ for this example.
