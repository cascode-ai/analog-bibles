
# Detailed solution - R029

**Approach:** The new initial voltages put X below the node on $C_2$. Identify the lower-potential terminal as the effective channel source, retain the figure's current arrow, then use charge conservation to distinguish equalization from threshold-limited transfer.

### Effective terminals and initial current

Call the original lower node S, with $V_S(0)=3\,\mathrm V$; $V_X(0)=1\,\mathrm V$. The gate is at 2 V and the body at ground. X is initially the effective source and S the effective drain. Define $\beta=\mu_nC_{ox}(W/L)$, $\lambda=0.1\,\mathrm{V^{-1}}$, and

$$V_{TH}(v)=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})[\sqrt{0.9\,\mathrm V+v}-\sqrt{0.9\,\mathrm V}],$$

$$u=2\,\mathrm V-V_X-V_{TH}(V_X),\qquad d=V_S-V_X.$$

Initially $V_{TH}(1\,\mathrm V)=0.8933747\,\mathrm V$, $u_0=0.1066253\,\mathrm V$, and $d_0=2\,\mathrm V>u_0$. Thus reverse conduction is saturated. Charge flows from $C_2$ to $C_1$, opposite the marked $I_X$ direction:

$$I_X(0)=-\frac{\beta}{2}(0.1066253\,\mathrm V)^2(1+0.1\times2)
=-(0.00682137\,\mathrm{V^2})\beta.$$

### Charge conservation and transient equation

With ideal capacitors and neglected gate/junction leakage,

$$I_X=-C_1\dot V_X=C_2\dot V_S,$$

$$C_1(V_X-1\,\mathrm V)=C_2(3\,\mathrm V-V_S).$$

Let $r=C_2/C_1$. Eliminate $V_S=3\,\mathrm V-(V_X-1\,\mathrm V)/r$. Until the limiting state, $V_X\le V_S$ and X remains the effective source. The current law is

$$I_X=-\beta\begin{cases}u^2(1+\lambda d)/2,&d\ge u>0,\\
(ud-d^2/2)(1+\lambda d),&0\le d<u,\ u>0.\end{cases}$$

Set current to zero for $u\le0$. Substituting into $\dot V_X=-I_X/C_1$ gives a single autonomous ODE. As transfer proceeds, $V_X$ rises, $V_S$ falls, $u$ and $d$ fall; hence the current magnitude falls and signed $I_X$ increases from its negative initial value toward zero. Both body junctions remain non-forward-biased.

### Threshold limit and capacitance-ratio boundary

The low-potential threshold limit $c$ solves

$$c+V_{TH}(c)=2\,\mathrm V.$$

Set $z=\sqrt{0.9\,\mathrm V+c}$. Then

$$z^2+\gamma z=2\,\mathrm V+0.9\,\mathrm V-0.7\,\mathrm V+\gamma\sqrt{0.9\,\mathrm V},\qquad c=z^2-0.9\,\mathrm V.$$

The positive root gives $c=1.09181495\,\mathrm V$. This is now the rising X limit. If the nodes equalize, conservation instead gives

$$V_f=\frac{(1\,\mathrm V)C_1+(3\,\mathrm V)C_2}{C_1+C_2}
=\frac{1+3r}{1+r}\,\mathrm V.$$

The two stopping mechanisms coincide at $V_f=c$, so

$$r_{crit}=\frac{c-1\,\mathrm V}{3\,\mathrm V-c}=0.04811638.$$

- For $r<r_{crit}$, $V_f<c$: the trajectory enters triode at $d=u$ and approaches $V_X=V_S=V_f$ with positive overdrive.
- For $r>r_{crit}$, the channel remains reverse-saturated and approaches $V_X=c$, $V_S=3\,\mathrm V-(c-1\,\mathrm V)/r>c$.
- For equality, zero overdrive and equal potentials coincide asymptotically at $c$.

The given $\lambda$ changes transient current and timing, but not these ideal zero-current limits.

### Examples and requested plots

With $\beta=1\,\mathrm{mA/V^2}$ and $C_1=1\,\mathrm{pF}$, the initial current is −0.00682137 mA and $\dot V_X(0)=0.00682137\,\mathrm{V/ns}$. The example limiting voltages are:

| $r$ | $V_X(\infty)$ (V) | $V_S(\infty)$ (V) | Mechanism |
|---|---|---|---|
| 0.02 | 1.03921569 | 1.03921569 | Triode equalization |
| 1 | 1.09181495 | 2.90818505 | Threshold limit |
| 3 | 1.09181495 | 2.96939502 | Threshold limit |

![Rising V_X](/q/R029/solution-vx.svg)

![Negative I_X tending to zero](/q/R029/solution-ix.svg)

The curves are numerical solutions of the stated ODE, with both sides of the $r=0.02$ region boundary sampled. The limits assume ideal capacitors, no switching injection, no subthreshold conduction and no reverse-junction leakage. They are channel-model limiting values, not a claim of permanent charge retention in a full physical device.

**Common mistake:** Keeping the original lower node as effective source despite its higher voltage.

**Common mistake:** Reusing the old 3 V/0 V conservation law or treating negative current increasing toward zero as an error. Here the reference arrow remains fixed while charge moves from $C_2$ to $C_1$.
