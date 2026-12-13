# Detailed solution - R278

### Initial condition and node equations

P is the common source and tail node. Set $v=V_Y-V_P$ and $i_C=C_1\,dv/dt$, positive from Y to P. Let $J_3,J_4$ be the PMOS currents into X,Y and $I_1,I_2$ the NMOS currents into P. Take matched same-type devices, an ideal tail source, and only $C_1$ storing charge.

$$J_3=I_1,\qquad J_4=I_2+i_C,\qquad I_1+I_2+i_C=I_{SS}.$$

Initially $v=0$, hence $V_Y=V_P$, $I_2=0$, and $i_C=J_4$. The branch described below requires $V_X\ge1.5\ \mathrm V-V_{Tn}(V_P)$ for $M_1$ saturation and $V_Y\le V_X+|V_{Tp}|$ for $M_4$ saturation. Check these headroom conditions at the chosen bias.

### Hyperbolic rise in the ideal mirror approximation

With both $\lambda$ values zero, $J_3=J_4$ while $M_4$ is saturated. Combined with KCL this gives $I_1=I_{SS}/2$, which fixes X and P. Write $\beta_n=\mu_n C_{ox}(W/L)_n$ and $u=\sqrt{I_{SS}/\beta_n}$, the input-pair overdrive on this branch. For $0\le v<u$, $I_2=\beta_n(uv-v^2/2)$, so

$$C_1\frac{dv}{dt}=\frac{\beta_n}{2}(u-v)^2,\qquad
v=\frac{ut}{t+\tau_0},\qquad
\tau_0=\frac{2C_1}{\beta_n u}.$$

This follows by integrating $d[1/(u-v)]/dt=\beta_n/(2C_1)$ with $v(0)=0$. The initial tangent has slope $I_{SS}/(2C_1)$. The curve approaches $V_P+u=1.5\ \mathrm V-V_{Tn}(V_P)$ asymptotically.

### Finite output conductance and the tail

For $V_Y<V_X$, $M_4$ has greater drain-to-source voltage magnitude than $M_3$. Meanwhile $M_2$ sinks less current than $M_1$. Thus $i_C=(J_4-J_3)+(I_1-I_2)>0$ on this branch. X and P can drift, so in general $dV_Y/dt=i_C/C_1+dV_P/dt$. When $M_2$ saturates at $V_Y=1.5\ \mathrm V-V_{Tn}(V_P)$, the matched saturated currents near equilibrium give

$$i_C\simeq(g_{o2}+g_{o4})(V_X-V_Y).$$

Here $g_{o2}$ and $g_{o4}$ are local output conductances. At equilibrium X and Y coincide. The low-impedance-drift approximation, taking X and P as nearly fixed, gives $\tau_2\simeq C_1/(g_{o2}+g_{o4})$.

### Reproduce the waveform

Example parameters are $V_{DD}=3$ V, $I_{SS}=200$ µA, $C_1=1$ pF, $\beta_n=2.68$ and $\beta_p=1.536$ mA/V², and $\lambda_n=0.1$, $\lambda_p=0.2$ in V⁻¹. Here $\beta=\mu C_{ox}W/L$, with example width-to-length ratios 20 (NMOS) and 40 (PMOS). Use $|V_{Tp}|=0.8$ V and $V_{Tn}(V_P)=0.7+0.45[\sqrt{0.9+V_P}-\sqrt{0.9}]$ in volts. For overdrive $u>0$ use $\beta(ud-d^2/2)(1+\lambda d)$ in triode and $\beta u^2(1+\lambda d)/2$ in saturation, with $d$ the nonnegative channel voltage magnitude. Use zero current in cutoff.

At each $v$, set $V_Y=V_P+v$, solve $J_3=I_1$ and $J_3+J_4=I_{SS}$ for X and P, then integrate $C_1\,dv/dt=J_4-I_2$. The example gives $(V_X,V_Y)=(1.891,0.460)$ V at startup and $i_C=110.48$ µA. The initial Y tangent is about 0.110 V/ns. At 5.28 ns $V_Y\simeq0.702$ V and $M_2$ enters saturation. At 50 ns $V_Y\simeq1.470$ V. Both voltages approach 1.874 V and P approaches 0.449 V. Linearizing the same capacitor equation near equilibrium gives about 39.7 ns. The plotted curves use finite $\lambda$ throughout. The hyperbolic formula describes the separate zero-$\lambda$ approximation.

![Transient voltages at X and Y](/q/R278/solution-waveforms.svg)
