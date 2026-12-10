# Detailed solution - G045

### Model and node equations

The gate is fixed at $V_G=0$, the bulk at $V_B=-1.5\ \mathrm V$, and the current sink removes $I=10\ \mu\mathrm A$ from the source for $t>0$. There is no external drain current path, but current can flow through its capacitance and through the channel. Define $I_D$ positive from drain to source. With fixed node capacitances to the fixed gate/bulk potentials, KCL gives

$$C_S\frac{dV_S}{dt}=I_D-I,\qquad C_D\frac{dV_D}{dt}=-I_D.$$

Use the given threshold $V_t=0.6\ \mathrm V$ and a long-channel square-law model with no body effect or channel-length modulation. For the primary numerical sketch, treat the node capacitances as constant extrinsic values and omit the intrinsic gate-channel capacitance; the effect of including the intrinsic gate-channel capacitance is quantified in the sensitivity section below.

Using the standard Gray Chapter 2 NMOS process parameters:

| Quantity | Meaning | Value |
| --- | --- | --- |
| $C_{jA}$ | Zero-bias bottom junction capacitance per area | $0.2\ \mathrm{fF/\mu m^2}$ |
| $C_{jsw}$ | Zero-bias field-oxide sidewall capacitance per length | $1.2\ \mathrm{fF/\mu m}$ |
| $c_{ov}$ | Gate-overlap capacitance per width, for each diffusion | $0.35\ \mathrm{fF/\mu m}$ |
| $k'$ | Square-law process transconductance parameter | $194\ \mu\mathrm{A/V^2}$ |
| $L_D$ | Lateral diffusion at each end of the drawn channel | $0.09\ \mu\mathrm m$ |
| $t_{ox}$ ($C_{ox}$) | Gate-oxide thickness (oxide capacitance per area, used for the Meyer check in Step 5) | $8\ \mathrm{nm}$ ($\approx4.32\ \mathrm{fF/\mu m^2}$) |

### Step 1 — Capacitances and current scale

The layout gives $W=10\ \mu\mathrm m$ and drawn $L=1\ \mu\mathrm m$. Each diffusion has area $A=1\times10=10\ \mu\mathrm m^2$ and field-oxide perimeter $P=10+1+1=12\ \mu\mathrm m$. The gate-side edge is accounted for by overlap, rather than counted again as field-oxide sidewall. Hence

$$C_S=C_D=C_{jA}A+C_{jsw}P+c_{ov}W=(2+14.4+3.5)\ \mathrm{fF}=19.9\ \mathrm{fF}.$$

Both the gate and bulk are fixed voltages, so the corresponding capacitors have stationary reference nodes. Let $C=C_S=C_D$. The effective length and transistor strength are

$$L_{\mathrm{eff}}=L-2L_D=0.82\ \mu\mathrm m,\qquad \beta=k'\frac{W}{L_{\mathrm{eff}}}=2.366\ \mathrm{mA/V^2}.$$

Define the voltage-slope scale and saturation overdrive scale by

$$\alpha=\frac{I}{C}=0.5025\ \mathrm{V/ns},\qquad u_0=\sqrt{\frac{2I}{\beta}}=0.09194\ \mathrm V.$$

Adding the two KCL equations eliminates the channel current. Starting from $V_S(0)=V_D(0)=1.5\ \mathrm V$ gives the useful charge-conservation relation

$$V_S(t)+V_D(t)=3\ \mathrm V-\alpha t.$$

### Step 2 — Cutoff

Initially $V_{GS}=-V_S=-1.5\ \mathrm V<V_t$, so $I_D=0$. Only the source capacitance discharges:

$$V_S(t)=1.5\ \mathrm V-\alpha t,\qquad V_D(t)=1.5\ \mathrm V.$$

Turn-on begins at $V_{GS}=V_t$, or $V_S=-0.6\ \mathrm V$. Thus

$$t_1=\frac{C(1.5\ \mathrm V+V_t)}{I}=4.179\ \mathrm{ns}.$$

### Step 3 — Saturation and its continuous turn-on transient

Let $u=V_{GS}-V_t=-V_S-V_t$ be the overdrive. Saturation requires $V_D-V_S\ge u$, equivalent here to $V_D\ge -V_t=-0.6\ \mathrm V$. In this region the square law and source KCL give

$$I_D=\frac{\beta u^2}{2},\qquad \frac{du}{dt}=\frac{I-I_D}{C}=\alpha\left(1-\frac{u^2}{u_0^2}\right).$$

Integrating with $u(t_1)=0$ gives

$$u(t)=u_0\tanh\left(\frac{\alpha(t-t_1)}{u_0}\right),\qquad V_S(t)=-V_t-u(t).$$

The source therefore approaches $-(V_t+u_0)=-0.69194\ \mathrm V$ continuously; it does not jump at turn-on. The settling scale is $u_0/\alpha\approx0.183\ \mathrm{ns}$. As $I_D$ approaches $I$, the source stops falling and the drain slope approaches $-I/C=-0.5025\ \mathrm{V/ns}$.

Use the charge-conservation relation $V_S(t)+V_D(t)=3\ \mathrm V-\alpha t$ to find the saturation boundary. Since $t_2-t_1\approx4.36\ \mathrm{ns}\gg u_0/\alpha\approx0.183\ \mathrm{ns}$, the source has settled to $V_S(t_2)\approx-(V_t+u_0)$. Substituting this together with the saturation-edge condition $V_D(t_2)=-V_t$ gives

$$-(V_t+u_0)+(-V_t)\approx 3\ \mathrm V-\alpha t_2 \implies \alpha t_2\approx 3\ \mathrm V+2V_t+u_0,$$

$$t_2\approx\frac{3\ \mathrm V+2V_t+u_0}{\alpha}=\frac{3+1.2+0.09194}{0.5025}\ \mathrm{ns}=8.541\ \mathrm{ns}.$$

At this boundary $V_S\approx-0.69194\ \mathrm V$, so $V_{DS}\approx u_0$, consistent with the saturation-to-triode criterion. The short turn-on transient accounts for the small difference from a rough two-ramp estimate of 8.4 ns.

### Step 4 — Triode and the endpoint

Once $V_D<-0.6\ \mathrm V$, use the triode law with $v=V_D-V_S$:

$$I_D=\beta\left(uv-\frac{v^2}{2}\right),\qquad 0\le v<u.$$

The channel connects the two nodes increasingly strongly. Away from the transition, their slopes are nearly equal. The KCL equations then require $I_D\approx I/2$, because the channel supplies the current charging the drain node while the sink removes current from both node capacitances. Therefore

$$\frac{dV_S}{dt}\approx\frac{dV_D}{dt}\approx-\frac{I}{C_S+C_D}=-0.2513\ \mathrm{V/ns}.$$

For $v\ll u$, the triode law reduces to $I_D\approx\beta uv$, so

$$V_{DS}=v\approx\frac{I}{2\beta u}.$$

Near $V_D=-1.5\ \mathrm V$, $u\approx0.90\ \mathrm V$, giving $v\approx2.35\ \mathrm{mV}$ and $V_S\approx-1.50235\ \mathrm V$. The source is slightly below the bulk by only a few millivolts; strong forward body-diode conduction is not part of this approximation. Charge conservation then gives the endpoint time without another ramp estimate:

$$t_f=\frac{3\ \mathrm V-\left[V_D(t_f)+V_S(t_f)\right]}{\alpha}\approx11.945\ \mathrm{ns}.$$

### Step 5 — Numerical check and sketch

Direct numerical integration (RK4, verified at time steps of 0.001 ns and 0.0005 ns) of the KCL and piecewise square-law equations gives the values below:

| Event | Time (ns) | $V_S$ (V) | $V_D$ (V) |
| --- | --- | --- | --- |
| Turn-on begins | 4.179 | −0.600 | +1.500 |
| Inside saturation | 5.000 | −0.69192 | +1.17936 |
| Saturation ends | 8.541 | −0.69194 | −0.600 |
| Inside triode | 10.000 | −1.01514 | −1.00999 |
| Requested endpoint | 11.945 | −1.50235 | −1.500 |

The plot uses these same equations and stops exactly when the drain reaches −1.5 V. The two voltages stay continuous, the source slope changes smoothly near turn-on, and the late-time slopes approach half the original source slope.

![Source and drain voltages from the stated constant-capacitance square-law model](/q/G045/solution-waveforms.svg)

### Sensitivity to the capacitance model

Because the problem statement fixes only the source-substrate and drain-substrate capacitances at their zero-bias values and does not require neglecting intrinsic gate-channel capacitance, two common alternatives bracket the timing while preserving the same three-phase shape:

- Including Meyer intrinsic gate-channel capacitance: With $t_{ox}=8\ \mathrm{nm}$ ($C_{ox}=\varepsilon_{ox}/t_{ox}\approx4.316\ \mathrm{fF/\mu m^2}$), the total intrinsic oxide capacitance is $C_{gc}=WL_{\mathrm{eff}}C_{ox}\approx35.4\ \mathrm{fF}$. Cutoff is unchanged ($t_1=4.179\ \mathrm{ns}$). In saturation, $C_{gsi}=\frac{2}{3}C_{gc}\approx23.6\ \mathrm{fF}$ adds to the source node during turn-on, delaying $t_2$ by $\Delta t_2\approx C_{gsi}u_0/I\approx0.217\ \mathrm{ns}$ to $t_2\approx8.76\ \mathrm{ns}$. In triode, $C_{gsi}+C_{gdi}=C_{gc}$ increases the total discharged capacitance from $39.8\ \mathrm{fF}$ to $C_S+C_D+C_{gc}\approx75.2\ \mathrm{fF}$, slowing the joint slope to $-I/75.2\ \mathrm{fF}\approx-0.133\ \mathrm{V/ns}$ and pushing the endpoint to $t_f\approx15.1\ \mathrm{ns}$ (RK4 gives $15.13\ \mathrm{ns}$ with continuous Meyer triode partitioning, or $15.19\ \mathrm{ns}$ with piecewise $\frac{1}{2}C_{gc}$ per node).
- Junction capacitances only: Omitting gate overlap as well gives $C_S=C_D=16.4\ \mathrm{fF}$, slopes $-0.610\ \mathrm{V/ns}$ (cutoff/saturation) and $-0.305\ \mathrm{V/ns}$ (triode), $t_1=3.44\ \mathrm{ns}$, $t_2\approx7.04\ \mathrm{ns}$, and $t_f\approx9.84\ \mathrm{ns}$.
