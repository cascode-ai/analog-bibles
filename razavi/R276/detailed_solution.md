# Detailed solution - R276

### Node equations and the startup model

The capacitor is between X and Y, with X positive and $v_C=V_X-V_Y=V_{DD}$ initially. Let $i_C=C_1\,dv_C/dt$ from X to Y. Let $I_1,I_2$ be signed NMOS currents from X,Y into the common source node P, and $J_3,J_4$ the PMOS currents into X,Y. With an ideal tail source, matched same-type devices, and only $C_1$ storing charge,

$$J_3=I_1+i_C,\qquad J_4+i_C=I_2,\qquad I_1+I_2=I_{SS}.$$

Hence $J_3+J_4=I_{SS}$ within this junction-free model. $M_4$ is saturated while $V_Y\le V_X+|V_{Tp}|$. With $U=V_{DD}-V_X-|V_{Tp}|>0$, the two PMOS currents give

$$I_{SS}=\frac{\beta_p U^2}{2}\{2+\lambda_p[2(V_{DD}-V_X)+v_C]\}.$$

Without channel-length modulation X is fixed on this branch. With finite $\lambda_p$, initial $v_C>0$ increases $J_4$ at fixed X and the required X is slightly higher. X drifts down as $v_C$ falls.

### Reverse current, triode, then saturation

The initial capacitor constraint gives $V_Y=V_X-V_{DD}$. In the junction-free example this is below P, so $I_2<0$. The lower channel terminal of $M_2$ acts as its source. The initial discharge current has contributions from $J_4$ and reverse conduction through $M_2$. The exact slope in the model is

$$\frac{dV_Y}{dt}=\frac{dV_X}{dt}-\frac{i_C}{C_1}
=\frac{dV_X}{dt}+\frac{J_4-I_2}{C_1}.$$

The current reverses sign at $V_Y=V_P$. For $V_P<V_Y<1.5\ \mathrm V-V_{Tn}(V_P)$, $M_2$ conducts forward in triode. It enters saturation at the upper boundary and the piecewise current law joins continuously there. $M_1$ stays saturated in the example.

A real grounded NMOS body may inject current when Y falls below ground. That current modifies the node equations. Junction characteristics, precharge and parasitic capacitances are needed to predict the early voltage or clamping time. The negative initial voltage and reverse segment in the figure are predictions of the junction-free channel model.

### Near equilibrium

Let $g_{o2}$ and $g_{o4}$ be the two local output conductances at the balanced all-saturated point. With equal gates and matched devices, the first-order differences are $I_1-I_2=g_{o2}v_C$ and $J_4-J_3=g_{o4}v_C$. Subtracting $J_4+i_C=I_2$ from $J_3=I_1+i_C$ gives $2i_C=(J_3-J_4)-(I_1-I_2)$, so

$$i_C=-\frac{g_{o2}+g_{o4}}{2}v_C,\qquad
\tau=\frac{2C_1}{g_{o2}+g_{o4}}=2C_1(r_{O2}\parallel r_{O4}).$$

Finite output conductance restores $v_C$ to zero. In the $\lambda=0$ square-law limit the model stops driving the capacitor as $M_2$ approaches saturation. For finite $\lambda$ the total rise in Y is $V_{DD}+V_X(\infty)-V_X(0^+)$.

### Reproduce the waveform

From Table 2.1, $t_{ox}=9\times10^{-9}$ m gives $C_{ox}=\varepsilon_{ox}/t_{ox}=(3.9\times8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm m)\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, so with $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$ and $\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$ the rounded textbook transconductance parameters are $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. Taking $V_{DD}=3$ V, $I_{SS}=200$ µA, $C_1=1$ pF, $\lambda_n=0.1\ \mathrm V^{-1}$, $\lambda_p=0.2\ \mathrm V^{-1}$, and illustrative width-to-length ratios $(W/L)_{1,2}=20$ and $(W/L)_{3,4}=40$ gives $\beta_n=\mu_n C_{ox}(W/L)_{1,2}=2.68$ mA/V² and $\beta_p=\mu_p C_{ox}(W/L)_{3,4}=1.536$ mA/V². Use $|V_{Tp}|=0.8$ V and $V_{Tn}(s)=0.7+0.45[\sqrt{0.9+s}-\sqrt{0.9}]$ in volts for a nonnegative source voltage $s$. For negative source voltages use the zero-body-bias threshold in this channel-only example. For positive overdrive $u$, use $\beta(ud-d^2/2)(1+\lambda d)$ in triode and $\beta u^2(1+\lambda d)/2$ in saturation, with $d$ the channel voltage magnitude, and use zero current in cutoff. For $M_2$ apply the corresponding current sign.

Solve the PMOS sum for X at each $v_C$, set $V_Y=V_X-v_C$, solve the tail equation for P, and integrate $C_1\,dv_C/dt=I_2-J_4$. Initially $(V_X,V_Y,V_P)=(1.907,-1.093,-0.509)$ V. At 2.63 ns Y crosses P at 0.362 V. At 13.76 ns Y reaches the saturation boundary at 0.705 V. At 50 ns $V_Y\simeq1.122$ V. Both voltages approach 1.874 V (with $V_P\simeq0.449$ V), so Y rises by about 2.967 V. At the balanced point ($I_{D2}=J_4=I_{SS}/2=100$ µA, $d_2=V_X-V_P\simeq1.425$ V, $d_4=V_{DD}-V_Y\simeq1.126$ V), differentiating $I_D=\frac{1}{2}\beta u^2(1+\lambda d)$ with respect to $d$ yields $r_O=(1+\lambda d)/(\lambda I_D)$, giving $r_{O2}\simeq114.25$ kΩ, $r_{O4}\simeq61.26$ kΩ, and a near-equilibrium time constant $\tau=2C_1(r_{O2}\parallel r_{O4})\simeq79.8$ ns. The estimate $4C_1/[I_{SS}(\lambda_n+\lambda_p)]\simeq66.7$ ns drops the factors $1+\lambda d$ from the output resistances.

![Transient voltages at X and Y](/q/R276/solution-waveforms.svg)
