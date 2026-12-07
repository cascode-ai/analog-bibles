# Detailed solution - R010

### Terminal biases and channel model

The source, drain and gate are at 1.0, 1.5 and 1.9 V, respectively, and the body is at $V_X$. Thus $V_{GS}=0.9\,\mathrm V$, $V_{DS}=0.5\,\mathrm V$ and $V_{SB}=1.0\,\mathrm V-V_X$. The body-effect equation gives

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

Table 2.1 gives $V_{TH0}=0.7\,\mathrm V$ (VTO), $\gamma=0.45\,\mathrm{V^{1/2}}$ (GAMMA) and $2|\phi_F|=0.9\,\mathrm V$ (PHI). Inserting these values gives

$$
\begin{aligned}
2|\phi_F|+V_{SB}&=0.9\,\mathrm V+(1.0\,\mathrm V-V_X)=1.9\,\mathrm V-V_X,\\
V_{TH}(V_X)&=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})
 \left(\sqrt{1.9\,\mathrm V-V_X}-\sqrt{0.9\,\mathrm V}\right).
\end{aligned}
$$

The $1.9\,\mathrm V$ in the square root is the sum of PHI and the source voltage. The gate voltage enters through $V_{GS}$.

The channel conducts in the square-law model when $V_{GS}>V_{TH}$ and is saturated when $V_{DS}\ge V_{GS}-V_{TH}$. From $V_X=0$ to $1.0\,\mathrm V$, the threshold falls from $0.893375\,\mathrm V$ to $0.700\,\mathrm V$. The overdrive $V_{OV}=V_{GS}-V_{TH}$ therefore rises from $6.63\,\mathrm{mV}$ to $0.200\,\mathrm V$. It remains positive and below $V_{DS}=0.5\,\mathrm V$, so this interval is in saturation in the square-law model. The starting overdrive is near threshold, where the strong-inversion result is a formal estimate.

Using UO and TOX from Table 2.1, $\mu_n=350\,\mathrm{cm^2/(V\,s)}=0.035\,\mathrm{m^2/(V\,s)}$ and $C_{ox}\simeq 3.9\varepsilon_0/(9\,\mathrm{nm})$, giving $\mu_n C_{ox}\simeq134.3\,\mu\mathrm{A/V^2}$. The aspect ratio $W/L$ is unspecified, so the graph uses $\beta=\mu_n C_{ox}W/L$ to normalize both quantities.

### Current and the two derivatives

With channel-length modulation, the saturation current is

$$I_D=\frac12\mu_n C_{ox}\frac WL(V_{GS}-V_{TH})^2(1+\lambda V_{DS}).$$

Here $1+\lambda V_{DS}=1+(0.1\,\mathrm{V^{-1}})(0.5\,\mathrm V)=1.05$ throughout the sweep. With negligible junction current, the channel drain current follows the arrow for $I_X$. Taking the gate derivative at fixed drain and body bias gives

$$
\frac{I_X}{\beta}=\frac12 V_{OV}^2(1+\lambda V_{DS}),\qquad
\frac{g_m}{\beta}
 =\frac{1}{\beta}\left.\frac{\partial I_X}{\partial V_{GS}}\right|_{V_{DS},\,V_{SB}}
 =V_{OV}(1+\lambda V_{DS}).
$$

At $V_X=0$, the square-law values are $I_X/\beta=\tfrac12(0.0066253\,\mathrm V)^2(1.05)\simeq2.30\times10^{-5}\,\mathrm{V^2}$ and $g_m/\beta\simeq6.96\times10^{-3}\,\mathrm V$. At $V_X=1\,\mathrm V$, they rise to $0.02100\,\mathrm{V^2}$ and $0.2100\,\mathrm V$.

During the body sweep $dV_{SB}/dV_X=-1$. Applying the chain rule to the threshold equation and using $dV_{OV}/dV_X=-dV_{TH}/dV_X$ gives

$$
\frac{dV_{TH}}{dV_X}=-\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}<0,\qquad
\frac{dg_m}{dV_X}=\frac{\beta(1+\lambda V_{DS})\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}>0.
$$

As $V_X$ increases, the square-root denominator decreases, so the slope of $g_m(V_X)$ increases. The body-sweep slope of the current at fixed gate, source and drain is

$$\frac{dI_X}{dV_X}=-g_m\frac{dV_{TH}}{dV_X}
 =g_m\frac{\gamma}{2\sqrt{2|\phi_F|+V_{SB}}}=g_{mb}.$$

The current slope is positive and grows as both $g_m$ increases and the denominator decreases. The two curves thus rise and bend upward. The plotted $g_m$ is the gate derivative. The sweep slope of $I_X$ is the body transconductance $g_{mb}$ within the channel model.

### Forward-bias limits

The source–body junction has forward-bias polarity for $V_X>1\,\mathrm V$ and the drain–body junction for $V_X>1.5\,\mathrm V$. The boundaries specify polarity. Junction current can become significant before the end of the dashed interval. If it is negligible through $1.5\,\mathrm V$, the formal channel continuation gives $V_{OV}\simeq0.3423\,\mathrm V$, $I_X/\beta\simeq0.06151\,\mathrm{V^2}$ and $g_m/\beta\simeq0.35942\,\mathrm V$ there.

Once junction injection matters, the total drain current can contain junction and parasitic bipolar contributions. PB and JS alone are insufficient to determine them without effective junction geometry and parasitic-device data. The total current and its gate derivative are therefore undetermined in the shaded region. The threshold square root is real through $V_X=1.9\,\mathrm V$, and applicability of the depletion approximation can end earlier.

![Current and gate transconductance curves](/q/R010/solution-curves.svg)
