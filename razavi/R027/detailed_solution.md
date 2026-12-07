# Detailed solution - R027

**Approach:** The stated circuit contains a floating two-node island after the switch opens. First derive the ideal KCL constraint, then state one explicit parasitic completion for the requested sketches.

### Ideal island and current definition

Let $i_C=C_1\,d(V_X-V_S)/dt$ flow from X to S. With channel-only conduction and no ground path,
$$I_X+i_C=0\quad\text{at X},\qquad I_X+i_C=I_1\quad\text{at S}.$$
These equations are inconsistent for $I_1\ne0$. Therefore the supplied data do not determine unique $V_X(t)$ and $I_X(t)$ waveforms.

Here $I_X$ denotes the conductive current entering the MOS drain terminal, excluding displacement current in an explicitly added drain-body capacitance. If a probe includes $C_{DB}$, its measured current is
$$I_{X,\mathrm{pin}}=I_X+C_{DB}\frac{dV_X}{dt}.$$
The distinction matters at the switching transient.


### Initial-transient model with parasitic capacitances

The capacitor initial condition is $V_X(0)-V_S(0)=3\,\mathrm V$, not $V_X(0)=3\,\mathrm V$. Grounded bulk does not fix source voltage.

To illustrate the initial transient without inventing a forward-junction law, take $V_b=1.5\,\mathrm V$, $I_1=0.10\,\mathrm{mA}$, $\beta=\mu_nC_{ox}(W/L)=1\,\mathrm{mA/V^2}$, $C_1=1\,\mathrm{pF}$ and $C_{px}=C_{ps}=20\,\mathrm{fF}$ to ground. Place $C_{px}$ directly on X outside the MOS conductive-current probe. Neglect reverse leakage, switching charge injection and gate capacitance. Assume the current sink is compliant for $V_S\ge0$.

Use the specified $\lambda=0.1\,\mathrm{V^{-1}}$ and

$$V_{TH}(V_S)=0.7\,\mathrm V+(0.45\,\mathrm{V^{1/2}})[\sqrt{0.9\,\mathrm V+V_S}-\sqrt{0.9\,\mathrm V}].$$

For $d=V_X-V_S\ge0$ and $u=V_b-V_S-V_{TH}(V_S)>0$,

$$I_{ch}=\begin{cases}\beta u^2(1+\lambda d)/2,&d\ge u,\\
\beta(ud-d^2/2)(1+\lambda d),&0\le d<u.\end{cases}$$

When $u\le0$, set $I_{ch}=0$. The low-gate test is therefore $V_b-V_S\le V_{TH}(V_S)$, not a test on $V_b$ alone.

### Initial point and coupled KCL

For this example only, assume a steady state before opening, with the battery selected so that the capacitor voltage is 3 V and the MOS supplies $I_1$. Then

$$I_1=\frac{\beta}{2}[1.5\,\mathrm V-V_S(0)-V_{TH}(V_S(0))]^2(1+0.1\times3),$$

giving $V_S(0)=0.334657\,\mathrm V$, $V_X(0)=3.334657\,\mathrm V$. The battery must hold X at this voltage before opening; the absolute initial voltages are not otherwise given by the problem.

After opening, while both nodes are nonnegative and the current sink is compliant, the two node equations use the same $i_C$ flowing from X to S. At X, the channel current and both capacitor currents leave the node. At S, the channel and $C_1$ currents enter and supply the sink and $C_{ps}$.

$$
\begin{aligned}
I_{ch}+C_1(\dot V_X-\dot V_S)+C_{px}\dot V_X&=0 &&\text{(node X)},\\
I_{ch}+C_1(\dot V_X-\dot V_S)&=I_1+C_{ps}\dot V_S &&\text{(node S)}.
\end{aligned}
$$

Collecting the $\dot V_X$ and $\dot V_S$ terms gives

$$
\begin{pmatrix}C_1+C_{px}&-C_1\\-C_1&C_1+C_{ps}\end{pmatrix}
\begin{pmatrix}\dot V_X\\\dot V_S\end{pmatrix}
=\begin{pmatrix}-I_{ch}\\I_{ch}-I_1\end{pmatrix}.
$$

Here $I_X=I_{ch}$ because the completion excludes junction injection on this interval. Adding the two equations gives $C_{px}\dot V_X+C_{ps}\dot V_S=-I_1$, so the equal-capacitance mean slope is $-2.5\,\mathrm{V/ns}$. Solving the matrix at the initial point gives $\dot V_X=-2.52475$ and $\dot V_S=-2.47525\,\mathrm{V/ns}$.

The exact X equation is $C_1\,d(V_X-V_S)/dt+C_{px}\dot V_X=-I_X$. The shortcut $\dot V_X\approx-I_{ch}/C_1$ is valid only when $V_S$ is nearly fixed and the parasitic term is negligible; it fails during the common-mode transient.

### Numerical waveform and boundary

Integrate the two derivatives with fourth-order Runge–Kutta (RK4), updating $I_{ch}$ from the node voltages. For example, at $t=0.05\,\mathrm{ns}$, $(V_X,V_S)\approx(3.2074,0.2119)\,\mathrm V$ and the saturation expression gives $I_X\approx0.1898\,\mathrm{mA}$. Locating the first $V_S=0$ crossing gives $V_S=0$ at $t=0.139117\,\mathrm{ns}$, with $V_X=2.973728\,\mathrm V$ and $I_X=0.415159\,\mathrm{mA}$. The device remains saturated: at this endpoint $u=0.8\,\mathrm V$ and $d=2.973728\,\mathrm V>u$. Its rising current follows the increasing overdrive while both node voltages fall.

![Illustrative voltage transient](/q/R027/solution-voltage.svg)

![Illustrative drain current](/q/R027/solution-current.svg)

### Discharge after the initial model boundary

The shaded time starts at $V_S=0$, the end of the calculated interval. If S goes sufficiently negative, the grounded body can inject current through the source–body junction and limit the fall of $V_S$. The sink can also leave its compliance range, in which case its actual current $I_{\mathrm{sink}}$ depends on $V_S$. These events can occur at different voltages.

With currents $j_X$ and $j_S$ injected from the body into X and S, respectively, the matrix right side becomes $(j_X-I_{ch},j_S+I_{ch}-I_{\mathrm{sink}})^T$. For the stated probe placement, $I_X=I_{ch}-j_X$.

If the source–body junction holds $V_S$ nearly fixed, the drain–body junction current is negligible and $M_1$ stays on, the X equation reduces to $(C_1+C_{px})\dot V_X\approx-I_{ch}$. The positive channel current then discharges $C_1$ from X through $M_1$ to S. As $d=V_X-V_S$ shrinks to the overdrive $u$, the channel enters triode and its current falls as $d$ shrinks further. If the sink loses compliance and $V_S$ still moves, both node equations are needed. For the equal parasitic capacitances in the example and negligible junction currents, subtraction gives

$$
(2C_1+C_{px})\frac{d(V_X-V_S)}{dt}=I_{\mathrm{sink}}-2I_{ch}.
$$

Thus if the sink current rolls off and $2I_{ch}>I_{\mathrm{sink}}$, the capacitor voltage keeps falling. A quantitative continuation requires the junction and sink characteristics and the relevant capacitances. The time and voltage of any clamp, peak drain current and final node voltages depend on those data.
