# Detailed solution - G067

Treat the circuit in Fig. 1 as a CE stage formed by Q1 driving a CB stage formed by Q2. Q1's emitter is grounded, Q1's collector is connected to Q2's emitter, and the bias source fixes Q2's base at ac ground. Both transistors are in forward-active operation. Use the hybrid-\(\pi\) small-signal model, retain \(r_o\), and neglect \(r_b\) and \(r_\mu\) as specified.

### Step 1 — Small-signal parameters

For either transistor,
\[
g_m=\frac{I_C}{V_T}
=\frac{250\,\mu\mathrm{A}}{26\,\mathrm{mV}}
=9.615\,\mathrm{mA/V}.
\]
Therefore
\[
r_\pi=\frac{\beta_0}{g_m}
=\frac{200}{9.615\,\mathrm{mA/V}}
=20.8\,\mathrm{k}\Omega ,
\qquad
r_o=\frac{V_A}{I_C}
=\frac{130\,\mathrm{V}}{250\,\mu\mathrm{A}}
=520\,\mathrm{k}\Omega .
\]

### Step 2 — Input resistance

The input is applied to the base of Q1, whose emitter is grounded. With \(r_b\) and \(r_\mu\) neglected, the base sees \(r_{\pi1}\), so
\[
R_i=r_{\pi1}=20.8\,\mathrm{k}\Omega .
\]

### Step 3 — Transconductance

For the short-circuit transconductance, set the output node at Q2's collector to ac ground. The Q1 controlled current \(g_{m1}v_i\) drives the shared Q1-collector/Q2-emitter node.

With Q2's base and collector at ac ground, the emitter resistance looking into Q2 is
\[
r_{e2}=\frac{r_{\pi2}}{\beta_0+1}
=\frac{\beta_0}{(\beta_0+1)g_{m2}}
=\frac{\alpha_0}{g_{m2}},
\qquad
\alpha_0=\frac{\beta_0}{\beta_0+1}=0.9950.
\]
Thus \(r_{e2}=103.5\,\Omega\). The \(r_{o2}\) branch is \(520\,\mathrm{k}\Omega\), so its parallel effect at this node is negligible at the stated precision.

The current entering Q2's emitter is the fraction
\[
\frac{r_{o1}}{r_{o1}+r_{e2}}
\]
of the Q1 current. Q2 transfers the fraction \(\alpha_0\) of that emitter current to its collector. Hence
\[
G_m\approx g_{m1}\alpha_0
\frac{r_{o1}}{r_{o1}+r_{e2}}
\]
\[
=(9.615\,\mathrm{mA/V})(0.9950)
\frac{520\,\mathrm{k}\Omega}{520\,\mathrm{k}\Omega+103.5\,\Omega}
=9.57\,\mathrm{mA/V}.
\]
At the usual cascode accuracy, \(r_{e2}\ll r_{o1}\) and \(\alpha_0\approx1\), so \(G_m\approx g_{m1}=9.6\,\mathrm{mA/V}\).

### Step 4 — Output resistance

Set \(v_i=0\). The Q1 controlled source is then zero, and \(r_{o1}=520\,\mathrm{k}\Omega\) connects Q2's emitter to ground. It therefore acts as emitter degeneration for Q2.

Let \(v_x\) be a test voltage at Q2's collector and \(i_x\) the current entering the collector. Because Q2's base is at ac ground, the emitter voltage is determined by
\[
R_E=r_{o1},\qquad
p=R_E\parallel r_{\pi2}.
\]
The emitter KCL gives the intermediate relations
\[
v_e=i_xp,\qquad
v_{be}=-v_e,
\]
and the collector current equation is
\[
i_x=g_{m2}v_{be}+\frac{v_x-v_e}{r_{o2}}.
\]
Substituting \(v_e=i_xp\) and \(v_{be}=-i_xp\), then solving for \(v_x/i_x\), gives
\[
R_o=\frac{v_x}{i_x}
=r_{o2}\left[1+g_{m2}p\right]+p.
\]

Numerically,
\[
p=520\,\mathrm{k}\Omega\parallel20.8\,\mathrm{k}\Omega
=20.0\,\mathrm{k}\Omega ,
\]
\[
g_{m2}p=(9.615\,\mathrm{mA/V})(20.0\,\mathrm{k}\Omega)=192.3,
\]
so
\[
R_o=(520\,\mathrm{k}\Omega)(1+192.3)+20.0\,\mathrm{k}\Omega
=100.5\,\mathrm{M}\Omega .
\]
Equivalently,
\[
p=\frac{r_{o1}}{1+g_{m2}r_{o1}/\beta_0},
\]
which shows why finite \(\beta_0\) limits the degeneration enhancement. Since \(g_{m2}r_{o1}/\beta_0=25\), the result approaches
\[
\beta_0r_{o2}=200(520\,\mathrm{k}\Omega)=104\,\mathrm{M}\Omega .
\]
The much larger MOS-cascode estimate \(g_{m2}r_{o2}r_{o1}\) does not apply here because it neglects the finite BJT \(\beta_0\).

### Step 5 — Maximum open-circuit voltage gain

With an ideal infinite-resistance load, the open-circuit voltage gain is the short-circuit transconductance multiplied by the output resistance:
\[
A_{vo}=\frac{v_o}{v_i}=-G_mR_o.
\]
Using the more precise \(G_m\),
\[
A_{vo}=-(9.57\,\mathrm{mA/V})(100.5\,\mathrm{M}\Omega)
=-9.6\times10^5 .
\]
Using \(G_m\approx g_{m1}\) gives \(-9.7\times10^5\). The negative sign is the inversion of the CE input stage.

Therefore,
\[
\boxed{
R_i=20.8\,\mathrm{k}\Omega,\quad
G_m\approx9.6\,\mathrm{mA/V},\quad
R_o\approx100.5\,\mathrm{M}\Omega,\quad
A_{vo}\approx-9.6\times10^5\ \text{to}\ -9.7\times10^5
}.
\]
