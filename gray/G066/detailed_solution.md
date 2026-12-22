# Detailed solution - G066

### 1. Set the operating point and choose the model

The collectors of $Q_1$ and $Q_2$ share the output node. The emitter of $Q_1$ connects to the base of $Q_2$ and to the ideal current sink $I_{\text{BIAS}}$. The base of $Q_1$ is at ac ground, and the emitter of $Q_2$ is grounded. Assume the dc collector bias keeps both transistors in forward-active operation and use the low-frequency hybrid-$\pi$ model. Retain $r_{o1}$ and $r_{o2}$, short $r_b$, and omit the $r_\mu$ branch.

The dc emitter current of $Q_1$ supplies the sink and the base current $I_{C2}/\beta_F$ of $Q_2$. Using $I_C=\beta_F I_B$ and $I_E=I_C+I_B$ gives

$$
I_{E1}=I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F},\qquad
I_{C1}=\frac{\beta_F}{\beta_F+1}
\left(I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F}\right).
$$

For each transistor with collector current $I_C$, the model parameters are

$$
g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac{\beta_0}{g_m},\qquad r_o=\frac{V_A}{I_C}.
$$

Since the devices have the same parameters, $n=I_{C2}/I_{C1}$ gives $r_{\pi1}=nr_{\pi2}$ and $r_{o1}=nr_{o2}$. The ideal current source opens in the small-signal circuit because its current is fixed. It sets the operating point through $I_{C1}$.

### 2. Find the small-signal voltage at the base of $Q_2$

Apply a test voltage $v_x$ to the common collectors and define $i_x$ as the current entering them. Let $v$ be the small-signal voltage at the emitter of $Q_1$, which is also the base of $Q_2$. Then $v_{be1}=-v$ and $v_{be2}=v$.

At the internal node, the current arriving from the collector through $r_{o1}$ supplies three currents leaving the node. The currents through $r_{\pi1}$ and $r_{\pi2}$ are $v/r_{\pi1}$ and $v/r_{\pi2}$. The controlled source of $Q_1$ contributes $g_{m1}v$ leaving the node, since its collector-to-emitter current is $g_{m1}v_{be1}=-g_{m1}v$. Kirchhoff's current law gives

$$
\frac{v_x-v}{r_{o1}}=g_{m1}v+\frac{v}{r_{\pi1}}+\frac{v}{r_{\pi2}}
\quad\Rightarrow\quad
v=\frac{v_x}{1+r_{o1}(g_{m1}+1/r_{\pi1}+1/r_{\pi2})}.
$$

### 3. Find the test current and output resistance

The test current is the sum of the two collector currents. From the node equation in Step 2, the bracket for $Q_1$ simplifies to $v/r_{\pi1}+v/r_{\pi2}$, so

$$
\begin{aligned}
i_x&=\left[-g_{m1}v+\frac{v_x-v}{r_{o1}}\right]+g_{m2}v+\frac{v_x}{r_{o2}}\\
&=\frac{v_x}{r_{o2}}+v\left(g_{m2}+\frac1{r_{\pi1}}+\frac1{r_{\pi2}}\right).
\end{aligned}
$$

Substitute $v$ from Step 2 and divide by $v_x$. The conductance $i_x/v_x$ is the sum of $1/r_{o2}$ and $1/R$, where $R$ is the effective resistance of the path that couples the output to the internal node through $r_{o1}$. Thus $r_o^c=v_x/i_x=r_{o2}\|R$, where $\|$ denotes a parallel combination, and

$$
\begin{aligned}
R
&=\frac{1+r_{o1}(g_{m1}+1/r_{\pi1}+1/r_{\pi2})}
{g_{m2}+1/r_{\pi1}+1/r_{\pi2}}\\
&=r_{o1}\,\frac{n+\beta_0+1+r_{\pi1}/r_{o1}}{(\beta_0+1)n+1}
=r_{o2}\,\frac{n(n+\beta_0+1+\beta_0 V_T/V_A)}{(\beta_0+1)n+1}.
\end{aligned}
$$

The second line follows by multiplying numerator and denominator by $r_{\pi1}$ and using $g_{m1}r_{\pi1}=\beta_0$, $g_{m2}r_{\pi1}=n\beta_0$, and $r_{\pi1}/r_{o1}=\beta_0 V_T/V_A$. The bias dependence enters through $n$. The term $\beta_0 V_T/V_A=200(26\ \mathrm{mV})/(130\ \mathrm V)=0.0400$ contributes less than $0.020\%$ relative to $n+\beta_0+1$ for $n>0$. Dropping just this term gives the usual approximation for $R$ with both Early resistances still included in $r_o^c$.

The node equation also shows how the current through $r_{o1}$ divides. The path into the emitter of $Q_1$ has conductance $g_{m1}+1/r_{\pi1}=(\beta_0+1)/r_{\pi1}$ when the current through $r_{o1}$ is accounted for separately. The path into the base of $Q_2$ has conductance $1/r_{\pi2}$. The base current through this second path produces the collector component $g_{m2}v=\beta_0 v/r_{\pi2}$, which explains how $r_{o1}$ affects both collector currents.

### 4. Evaluate $I_{\text{BIAS}}=1\ \mathrm{mA}$

For both requested cases, $I_{C2}=1\ \mathrm{mA}$ gives $I_{B2}=I_{C2}/\beta_F=5.00\ \mathrm{\mu A}$, $r_{\pi2}=\beta_0 V_T/I_{C2}=5.20\ \mathrm{k\Omega}$, and $r_{o2}=V_A/I_{C2}=130\ \mathrm V/(1\ \mathrm{mA})=130\ \mathrm{k\Omega}$.

Using the dc relation from Step 1,

$$
I_{C1}=\frac{200}{201}(1.00\ \mathrm{mA}+5.00\ \mathrm{\mu A})=1.00\ \mathrm{mA}.
$$

The two transistors have equal collector currents, so $n=1$ and $r_{o1}=r_{o2}$. The expression from Step 3 gives

$$
R=(130\ \mathrm{k\Omega})\frac{202.04}{202}\approx130\ \mathrm{k\Omega},\qquad
r_o^c=r_{o2}\|R\approx65.0\ \mathrm{k\Omega}.
$$

### 5. Evaluate $I_{\text{BIAS}}=0$

The emitter of $Q_1$ still supplies the base current of $Q_2$, so $Q_1$ remains on. The dc relation from Step 1 gives

$$
I_{C1}=\frac{200}{201}(5.00\ \mathrm{\mu A})
=\frac{1\ \mathrm{mA}}{201}\approx4.98\ \mathrm{\mu A}.
$$

Hence $n=201$, $r_{\pi1}=201r_{\pi2}\approx1.045\ \mathrm{M\Omega}$, and $r_{o1}=201r_{o2}=26.13\ \mathrm{M\Omega}$. The two conductances at the internal node identified in Step 3 are now equal because $r_{\pi1}=(\beta_0+1)r_{\pi2}$. Half the current arriving through $r_{o1}$ therefore enters the base of $Q_2$, where it is multiplied by $\beta_0$ to give the controlled collector current. Substituting $n=201$ into Step 3 gives

$$
R=(130\ \mathrm{k\Omega})\frac{201(402.04)}{201^2+1}\approx260\ \mathrm{k\Omega},\qquad
r_o^c=r_{o2}\|R\approx86.7\ \mathrm{k\Omega}\approx\tfrac23r_{o2}.
$$

### 6. Explain the dependence on bias current

At fixed $I_{C2}$, increasing $I_{\text{BIAS}}$ increases $I_{C1}$ and decreases $n$. In the ratio

$$
\frac{R}{r_{o2}}=\frac{n+\beta_0+1+\beta_0V_T/V_A}{\beta_0+1+1/n},
$$

the numerator falls and the denominator rises as $n$ decreases. Thus $R$ and $r_o^c$ decrease with increasing $I_{\text{BIAS}}$ while the forward-active model applies. For example, at $I_{C2}=1\ \mathrm{mA}$, Step 3 gives $74.3\ \mathrm{k\Omega}$ at $I_{\text{BIAS}}=10\ \mathrm{\mu A}$ and $66.5\ \mathrm{k\Omega}$ at $100\ \mathrm{\mu A}$.
