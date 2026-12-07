# Detailed solution - R021

**Approach:** Find the source and the body-dependent threshold, solve the resistor load equation, and sketch the part of the sweep covered by the channel-only model.

### Terminal voltages and model

The gate is fixed at 2 V, one channel terminal is fixed at 1 V, and the body is driven by $V_{in}$. First neglect junction currents. If $V_{out}$ approaches 1 V from above, $V_{DS}$ and the channel current approach zero, while $R_1$ still supplies $(3\,\mathrm V-V_{out})/R_1>0$. Below 1 V the channel current from the fixed terminal would also flow into the output. Thus the channel-only operating point is above 1 V and the fixed terminal is the operating source.

The Level 1 threshold equation is

$$V_{TH}=V_{TH0}+\gamma\left[\sqrt{2\Phi_F+V_{SB}}-\sqrt{2\Phi_F}\right].$$

Substitute $V_{TH0}=0.7\,\mathrm V$, $\gamma=0.45\,\mathrm{V^{1/2}}$, $2\Phi_F=0.9\,\mathrm V$ and $V_{SB}=1\,\mathrm V-V_{in}$. On $0\le V_{in}\le1\,\mathrm V$, $V_{TH}$ decreases from 0.8934 to 0.7000 V. With $V_{GS}=1\,\mathrm V$, the overdrive $V_{OV}=V_{GS}-V_{TH}$ is already positive at the start and grows from 0.1066 to 0.3000 V. The source–body junction is reverse-biased or at zero bias in this interval.

### Load equation and region test

Define $\beta=\mu_n C_{ox}W/L$ (in $\mathrm{A/V^2}$) and $V_{DS}=V_{out}-1\,\mathrm V$. With $\lambda=0.1\,\mathrm{V^{-1}}$, use the continuous Level 1 channel model. KCL equates the resistor and channel currents.

$$\frac{3\,\mathrm V-V_{out}}{R_1}=
\begin{cases}
\dfrac{\beta}{2}V_{OV}^2(1+\lambda V_{DS}), & V_{DS}\ge V_{OV},\\
\beta\left(V_{OV}V_{DS}-\dfrac{V_{DS}^2}{2}\right)(1+\lambda V_{DS}), & 0<V_{DS}<V_{OV}.
\end{cases}$$

In saturation, substitute $V_{out}=1\,\mathrm V+V_{DS}$ and solve the linear equation for $V_{DS}$.

$$V_{DS}=\frac{2\,\mathrm V-\beta R_1 V_{OV}^2/2}{1+\lambda\beta R_1 V_{OV}^2/2},\qquad V_{out}=1\,\mathrm V+V_{DS}.$$

Set $V_{DS}=V_{OV}$ to find the upper limit on $\beta R_1$ for saturation at a given input.

$$(\beta R_1)_{\mathrm{sat,max}}=\frac{2(2\,\mathrm V-V_{OV})}{V_{OV}^2(1+\lambda V_{OV})}.$$

At $V_{in}=0$ the limit is about $329.6\,\mathrm{V^{-1}}$. At 1 V it is $36.68\,\mathrm{V^{-1}}$. For example, with $\beta R_1=10\,\mathrm{V^{-1}}$ and $V_{in}=1\,\mathrm V$, the term $\beta R_1 V_{OV}^2/2$ is 0.450 V. Then $V_{DS}=1.550\,\mathrm V/1.045=1.483\,\mathrm V$ and $V_{out}=2.483\,\mathrm V$. The computed $V_{DS}$ exceeds 0.300 V, as saturation requires.

### Triode and slope

If the saturation test fails, solve the triode load equation with $0<V_{DS}<V_{OV}$. Its load current decreases with $V_{DS}$, and its channel current increases, giving a unique root. For $\beta R_1=100\,\mathrm{V^{-1}}$, the equality in the region test occurs at $V_{in}\approx0.4688\,\mathrm V$ and $V_{out}\approx1.189\,\mathrm V$. The two current laws and their first partial derivatives agree at $V_{DS}=V_{OV}$, so the slope is continuous there. For $\beta R_1=1000\,\mathrm{V^{-1}}$, solving the triode equation gives the following low output levels.

| $\beta R_1$ (units $\mathrm{V^{-1}}$) | $V_{out}$ at $V_{in}=0$ (V) | $V_{out}$ at $V_{in}=1\,\mathrm V$ (V) | Region over the sweep |
| --- | --- | --- | --- |
| 10 | 2.932 | 2.483 | Saturation |
| 100 | 2.355 | 1.073 | Saturation to triode |
| 1000 | 1.0205 | 1.0067 | Triode |

For the slope, $dV_{GS}=0$, $dV_{BS}=dV_{in}$, and $dV_{DS}=dV_{out}$. Equate the incremental resistor current to the incremental channel current and rearrange.

$$-\frac{dV_{out}}{R_1}=g_{mb}\,dV_{in}+g_{ds}\,dV_{out},\qquad
\frac{dV_{out}}{dV_{in}}=-\frac{R_1g_{mb}}{1+R_1g_{ds}}<0.$$

Here $g_{mb}=\eta g_m$ with $\eta=\gamma/[2\sqrt{2\Phi_F+V_{SB}}]$, and $g_{ds}$ is the channel output conductance. In saturation $g_m=\beta V_{OV}(1+\lambda V_{DS})$ and $g_{ds}=\lambda\beta V_{OV}^2/2$. Substituting the saturation solution shows that $g_{mb}$ increases as $V_{in}$ rises. Its factor $V_{OV}/(1+\lambda\beta R_1 V_{OV}^2/2)$ increases over the saturation range. The magnitude of the slope is proportional to $\eta V_{OV}/(1+\lambda\beta R_1 V_{OV}^2/2)^2$. As $V_{in}$ increases, $\eta$ and $V_{OV}$ increase. The $V_{OV}$-dependent factor also increases because $\lambda\beta R_1 V_{OV}^2/2<0.2$ in saturation by the region test. Thus the curve bends downward in saturation.

### Forward-biased junctions

At $V_{in}=1\,\mathrm V$ the source–body junction is at zero bias. Above this input it is forward-biased. While $1\,\mathrm V<V_{in}<V_{out}$, the drain–body junction remains reverse-biased. With significant injection at the source, the drain can collect electrons through the lateral npn, drawing additional current from the output. When $V_{in}>V_{out}$ the drain–body junction becomes forward-biased and supplies current to the output. That contribution limits the downward excursion and can turn the output upward if it dominates. The load, junction parameters and bipolar collection determine the actual continuation.

### Result

The illustrated channel-only branches fall up to $V_{in}=1\,\mathrm V$ with load-dependent levels. The shaded region extends to 3 V and needs a junction model for a quantitative curve.

![Output versus bulk input](/q/R021/solution-vout.svg)
