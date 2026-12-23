# Detailed solution - A400

The cross-coupled NMOS pair forms a positive-feedback latch that exponentially regenerates its initial output voltage difference as $\Delta V_{out}(t)=\Delta V_i\,e^{t/\tau_L}$, with $\tau_L\approx C/g_m$ when $g_mR\gg1$. We first confirm the saturation operating point and derive the differential regeneration equation from node KCL, next compute $g_m$, $R$, $C$, and $\tau_L$ at $I_D=50\ \mu\mathrm{A}$, and finally evaluate the four required times from the logarithm of the target-to-initial voltage ratio.

### Step 1 — Operating point and regeneration model

At the balanced metastable point ($v_{o1}=v_{o2}=V_{OQ}$), each transistor has $V_{DS}=V_{GS}=V_{OQ}>V_{GS}-V_{TN}$ (for $V_{TN}>0$), so both M1 and M2 operate in saturation and each carries the dc latch current $I_D=50\ \mu\mathrm{A}$.

In the small-signal circuit around this operating point, M1's gate connects to $v_{o2}$ and M2's gate connects to $v_{o1}$ while both sources are grounded. Thus node $v_{o1}$ sees $C_{gs2}$ to ground and node $v_{o2}$ sees $C_{gs1}$ to ground, giving equal node capacitances $C\approx\tfrac{2}{3}WLC_{ox}$. With ideal dc bias current sources $I_1$ and $I_2$, the small-signal resistance from each output node to ac ground is $R=r_{ds}=1/(\lambda_N I_D)$.

Writing KCL at nodes $v_{o1}$ and $v_{o2}$ yields

$$
C\frac{dv_{o1}}{dt}+\frac{v_{o1}}{R}+g_m v_{o2}=0,\qquad
C\frac{dv_{o2}}{dt}+\frac{v_{o2}}{R}+g_m v_{o1}=0.
$$

Subtracting the second equation from the first for $\Delta V_{out}(t)=v_{o1}(t)-v_{o2}(t)$ gives

$$
C\frac{d\Delta V_{out}}{dt}=\Bigl(g_m-\frac{1}{R}\Bigr)\Delta V_{out}
\quad\Rightarrow\quad
\Delta V_{out}(t)=\Delta V_i\,e^{t/\tau_L},
$$

where the latch regeneration time constant is

$$
\tau_L=\frac{C}{g_m-1/R}=\frac{RC}{g_mR-1}\approx\frac{C}{g_m}\qquad (g_mR\gg1).
$$

Solving for the time required to grow from $\Delta V_i$ to a target difference $\Delta V_{out}$ gives

$$
t=\tau_L\ln\frac{\Delta V_{out}}{\Delta V_i}.
$$

### Step 2 — Small-signal parameters and time constant at 50 µA

Using the strong-inversion saturation model with $W/L=10\ \mu\mathrm{m}/1\ \mu\mathrm{m}=10$ and $I_D=50\ \mu\mathrm{A}$:

$$
g_m=\sqrt{2K'_N\frac{W}{L}I_D}=\sqrt{2(110\ \mu\mathrm{A/V^2})(10)(50\ \mu\mathrm{A})}=331.7\ \mu\mathrm{S}\approx332\ \mu\mathrm{S},
$$

$$
R=r_{ds}=\frac{1}{\lambda_N I_D}=\frac{1}{(0.04\ \mathrm{V^{-1}})(50\ \mu\mathrm{A})}=500\ \mathrm{k\Omega},\qquad
g_mR=(331.7\ \mu\mathrm{S})(500\ \mathrm{k\Omega})=165.8\approx166\gg1.
$$

Thus the assumption $g_mR\gg1$ holds well. The dominant gate–source capacitance at each node is

$$
C\approx\tfrac{2}{3}WLC_{ox}=\tfrac{2}{3}(10\ \mu\mathrm{m})(1\ \mu\mathrm{m})(24.7\times10^{-4}\ \mathrm{F/m^2})=16.47\ \mathrm{fF}\approx16.5\ \mathrm{fF}.
$$

Computing $\tau_L$ from unrounded intermediate values gives

$$
\tau_L\approx\frac{C}{g_m}=\frac{16.47\ \mathrm{fF}}{331.7\ \mu\mathrm{S}}=0.04965\ \mathrm{ns}\approx0.0496\ \mathrm{ns}\quad(\approx0.050\ \mathrm{ns}).
$$

Retaining the finite output conductance $1/R=2.00\ \mu\mathrm{S}$ gives $\tau_L=C/(g_m-1/R)=0.04995\ \mathrm{ns}\approx0.0500\ \mathrm{ns}$, only $0.6\%$ larger. Physically, because $C$ is fixed by device geometry while $g_m\propto\sqrt{I_D}$ in strong inversion, the latch time constant scales as $\tau_L\propto 1/\sqrt{I_D}$.

### Step 3 — Full-swing time and propagation delay

Define the normalized initial difference $x=\Delta V_i/(V_{OH}-V_{OL})$. Then the time to reach full swing $\Delta V_{out}=V_{OH}-V_{OL}$ is $t=\tau_L\ln(1/x)$, and the propagation delay to half swing $\Delta V_{out}=0.5(V_{OH}-V_{OL})$ is $t_p=\tau_L\ln(0.5/x)$. Evaluating both with unrounded $\tau_L=0.04965\ \mathrm{ns}$:

| $\Delta V_i$ | Full-swing time $t$ (to $V_{OH}-V_{OL}$) | Propagation delay $t_p$ (to $0.5(V_{OH}-V_{OL})$) |
|---|---|---|
| $0.01(V_{OH}-V_{OL})$ | $\tau_L\ln 100=4.605\,\tau_L=0.229\ \mathrm{ns}$ | $\tau_L\ln 50=3.912\,\tau_L=0.194\ \mathrm{ns}$ |
| $0.1(V_{OH}-V_{OL})$ | $\tau_L\ln 10=2.303\,\tau_L=0.114\ \mathrm{ns}$ | $\tau_L\ln 5=1.609\,\tau_L=0.0799\ \mathrm{ns}$ |

(If the finite $-1/R$ term is retained so that $\tau_L=0.04995\ \mathrm{ns}$, the four values become $0.230\ \mathrm{ns}$, $0.195\ \mathrm{ns}$, $0.115\ \mathrm{ns}$, and $0.0804\ \mathrm{ns}$.)

The full-swing times are small-signal exponential estimates: as $\Delta V_{out}$ approaches $V_{OH}-V_{OL}$, one transistor enters triode or cuts off and regeneration slows, so the actual time to reach the final rails is somewhat longer. The half-swing propagation delays remain within the region where the small-signal exponential model applies well.
