# Detailed solution - R099

### Device model

Use $\lambda_n=0.1\,\mathrm{V^{-1}}$ and $\lambda_p=0.2\,\mathrm{V^{-1}}$ from Table 2.1 and $V_{DD}=3\,\mathrm V$.

For overdrive $u$, drain-source voltage magnitude $d\ge0$, and $\beta=\mu C_{ox}W/L$, use the Level 1 current magnitude
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

For the NMOS with a raised source $s=V_{SB}$, use
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### Set up the equal-current equations

The PMOS $M_3$ is driven by $V_{in}$. $M_2$ is the common-gate device above $M_1$, and its threshold depends on the internal voltage $X$ at its source. The NMOS bulks are grounded. The PMOS source and bulk are at 3 V. With $v=V_{out}$, the overdrive and drain-voltage magnitude for each device are
$$M_1:(V_{b2}-0.7,X),\qquad M_2:(V_{b1}-X-V_{TH}(X),v-X),\qquad M_3:(2.2-V_{in},3-v)$$
with voltages in volts. For a trial $v$, first find $X$ by equating $I_{D1}$ and $I_{D2}$. Adjust $v$ until $I_{D1}=I_{D2}=|I_{D3}|$. For a conducting stack take $0\le X\le v\le3$ V.

When $V_{in}<2.2$ V and $M_3$ is strongly on, a small $3-v$ can supply all the pull-down current. In deep triode its resistance is approximately $1/[\beta_3(2.2-V_{in})]$, which grows as the input rises. With an active pull-down and $V_{in}\ge2.2$ V, zero current requires $v=X=0$. If $V_{b1}\le0.7$ V or $V_{b2}\le0.7$ V, the stack provides no pull-down. Then the on PMOS sets $v=3$ V, and the output floats when the PMOS cuts off.

### Test the saturation window

The PMOS first saturates at $v=V_{in}+0.8$ V in the illustrated case. The lower edge of the three-saturation window is $v=V_{b1}-V_{TH}(X)$ if $M_2$ leaves saturation first and $M_1$ still satisfies $X\ge V_{b2}-0.7$ V. When $X$ subsequently reaches $V_{b2}-0.7$ V, both NMOS devices enter or remain in triode. As the PMOS overdrive tends to zero, the current and hence both NMOS voltage drops tend to zero. Find each boundary by including its equality in the equal-current equations. With different biases some of these transitions may change order or be absent.

In the $\lambda=0$ approximation, $I_{10}=\beta_1(V_{b2}-0.7)^2/2$ is the saturated $M_1$ current for positive overdrive. Equating it to the saturated PMOS current gives $V_{in}^*=2.2-\sqrt{2I_{10}/\beta_3}$. An ideal three-saturation solution at this input needs a match in the sweep, $X\ge V_{b2}-0.7$ V at the required $M_2$ current, and $V_{b1}-V_{TH}(X)\le v\le V_{in}^*+0.8$ V. This estimates the neighborhood of the drop. With finite $\lambda$ the saturation currents also depend on the node voltages.

With all three transistors saturated, let $\delta x$ be the signal voltage at $X$ and $\delta i$ the current flowing from the output into the cascode. Let $g_m$, $g_{mb}$ and $r_o$ denote the gate transconductance, bulk transconductance and output resistance. Hold both NMOS gates at AC ground and apply a test voltage $\delta v$ at the drain of $M_2$. KCL at $X$ gives

$$\delta i=\frac{\delta x}{r_{o1}}=\frac{\delta v-\delta x}{r_{o2}}-(g_{m2}+g_{mb2})\delta x.$$

Substituting $\delta x=r_{o1}\delta i$ gives

$$R_{down}=\frac{\delta v}{\delta i}=r_{o1}+r_{o2}+(g_{m2}+g_{mb2})r_{o1}r_{o2}.$$

The input $M_3$ injects $-g_{m3}\delta V_{in}$ into this load in parallel with its own $r_{o3}$, so $A_v=-g_{m3}(r_{o3}\parallel R_{down})$. Without the required saturation headroom, the three-saturation high-gain segment can disappear.

### Numerical sketch

Take $(V_{b1},V_{b2})=(1.6,1.0)$ V and $(\beta_1,\beta_2,\beta_3)=(2,2,1)\,\mathrm{mA/V^2}$. The ideal match uses $I_{10}=0.090$ mA and gives $V_{in}^*=1.776$ V. For the finite-$\lambda$ PMOS boundary, set $v=V_{in}+0.8$ V. At the solution $V_{in}=1.7821$ V, $3-v=0.4179$ V and the PMOS current is $\tfrac12(1)(0.4179)^2(1+0.2\times0.4179)=0.0946$ mA. The NMOS equations give $X=0.512$ V, above the $M_1$ saturation boundary at 0.300 V.

| $V_{in}$ (V) | 0 | 1.782 | 1.800 | 1.838 | 1.851 | 2.100 | 2.200–3.000 |
|---|---:|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 2.957 | 2.582 | 2.090 | 0.796 | 0.394 | 0.018 | 0 |
| Event | | $M_3$ saturates | | $M_2$ enters triode | $M_1$ enters triode | | $M_3$ off |

The fall at $V_{in}=1.800$ V has a slope of about $-29$. The curve is continuous at the region boundaries and approaches the zero-output segment with zero slope.

![Illustrative characteristic](/q/R099/solution-transfer.svg)
