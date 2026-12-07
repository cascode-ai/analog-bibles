
# Detailed solution - R028

**Approach:** Both capacitors and the MOS source return to ground. The current source transfers charge from X to the gate, while the MOS provides an additional path from X to ground.

### Topology, signs and initial conditions

Let $V_G$ be the upper plate voltage of $C_2$. The figure's $I_X$ arrow includes both $I_1$ and MOS drain current $I_D$. For ideal capacitors, negligible gate current and a compliant positive current source,

$$C_2\frac{dV_G}{dt}=I_1,\qquad
C_1\frac{dV_X}{dt}=-(I_1+I_D),\qquad
I_X=I_1+I_D=-C_1\frac{dV_X}{dt}.$$

The capacitor initial voltages give

$$V_X(0)=1\,\mathrm V,\qquad V_G(0)=3\,\mathrm V,\qquad
V_G(t)=3\,\mathrm V+\frac{I_1}{C_2}t.$$

Define $\beta=\mu_nC_{ox}(W/L)$ and use $V_{TH}=0.7\,\mathrm V$ and $\lambda=0.1\,\mathrm{V^{-1}}$. The grounded source and body have zero body bias. The tabulated mobility and oxide thickness give $\mu_n C_{ox}\approx134.3\,\mu\mathrm{A/V^2}$ from $C_{ox}\simeq3.9\varepsilon_0/\mathrm{TOX}$. The transistor dimensions are unspecified.

### Region selection and governing equation

Initially $V_{DS}=1\,\mathrm V$ and $V_{OV}=V_{GS}-V_{TH}=2.3\,\mathrm V$. Since $0<V_{DS}<V_{OV}$, the NMOS conducts in triode from the start.

While $V_X\ge0$, positive $I_1$ makes $V_X$ decrease and $V_G$ increase. Hence $V_X<V_{OV}$ continues to hold until the zero crossing. Use the square-law triode expression with the Level 1 modulation factor.

$$I_D=\beta\left[\left(2.3\,\mathrm V+\frac{I_1t}{C_2}\right)V_X-\frac{V_X^2}{2}\right](1+\lambda V_X).$$

Substitution into X-node KCL gives

$$C_1\dot V_X=-I_1-
\beta\left[\left(2.3\,\mathrm V+\frac{I_1t}{C_2}\right)V_X-\frac{V_X^2}{2}\right](1+\lambda V_X).$$

The initial channel and measured branch currents are

$$I_D(0)=\beta\left[(2.3\,\mathrm V)(1.0\,\mathrm V)-\frac{(1.0\,\mathrm V)^2}{2}\right](1.10)
 =(1.98\,\mathrm{V^2})\beta,\qquad
I_X(0)=I_1+(1.98\,\mathrm{V^2})\beta.$$

For fixed parameters, the ODE and initial condition determine the transient. Since $I_D\ge0$ before the zero crossing, $\dot V_X\le-I_1/C_1$. A compliant current source therefore takes $V_X$ to zero by $C_1V_X(0)/I_1$.

### Reproducible example and boundary

Take $I_1=0.1\,\mathrm{mA}$, $\beta=1\,\mathrm{mA/V^2}$, $C_1=C_2=1\,\mathrm{pF}$; with ns, mA and pF, $1\,\mathrm{mA}/1\,\mathrm{pF}=1\,\mathrm{V/ns}$. Then $I_X(0)=2.08\,\mathrm{mA}$ and $\dot V_X(0)=-2.08\,\mathrm{V/ns}$. RK4 integration gives the first zero at $t_0=1.402916\,\mathrm{ns}$. At this point $I_D=0$, $I_X=I_1=0.1\,\mathrm{mA}$ and $\dot V_X=-0.1\,\mathrm{V/ns}$.

![V_X positive-voltage transient](/q/R028/solution-voltage.svg)

![Total X branch current](/q/R028/solution-current.svg)

![Current near the zero crossing](/q/R028/solution-current-tail.svg)

### How the current shape depends on the parameters

While the source delivers constant $I_1$, the gate ramp raises the channel current at a fixed $V_X$, and the falling $V_X$ lowers it at a fixed gate voltage. Applying the chain rule to the triode law gives

$$
\frac{d I_X}{dt}
 =\frac{\partial I_D}{\partial V_G}\frac{I_1}{C_2}
 +\frac{\partial I_D}{\partial V_X}\dot V_X,\qquad
\frac{\partial I_D}{\partial V_G}=\beta V_X(1+\lambda V_X),
$$

$$
\frac{\partial I_D}{\partial V_X}
 =\beta\left[(V_{OV}-V_X)(1+\lambda V_X)
       +\lambda(V_{OV}V_X-V_X^2/2)\right].
$$

The gate term is nonnegative, while the drain term is negative in the conducting interval. For the plotted values the initial slope is $-3.2388\,\mathrm{mA/ns}$ and the numerical solution decreases to $I_1$. Setting $C_2=0.02\,\mathrm{pF}$ with the other example parameters fixed gives an initial slope of $+2.1512\,\mathrm{mA/ns}$. At the zero crossing the gate term vanishes and the slope is $-\beta V_{OV} I_1/C_1<0$. Thus the sign of the initial current slope can change even though the voltage always falls.

### Beyond the displayed model

The ideal gate ramp requires source compliance at the evolving voltage $V_X-V_G$. The example assumes it throughout $0\le t\le t_0$; a real source can depart sooner. At $V_X<0$, the grounded-body drain junction becomes forward biased and the effective source/drain assignment changes. The shaded interval after $t_0$ requires a junction model and the source's compliance characteristic to determine the waveforms.
