# Detailed solution - A060

First find the dc operating point to establish each transistor's region of operation. Because M2's gate draws no dc current, M1 carries zero dc current and acts as a small-signal resistor in nonsaturation, while M2 acts as a grounded MOS capacitor. Replacing both transistors with their Level-1 (Meyer) small-signal models reduces the circuit to a first-order RC low-pass network whose pole follows directly from nodal analysis at $v_{out}$.

### Step 1 — DC operating point and operating regions

The only dc load at $v_{out}$ is the gate of M2, which draws zero dc current ($I_{G2}=0$). Therefore M1 carries $I_{D1}=0$. With its gate at $V_{G1}=5\ \mathrm{V}$ and its source driven by $V_{IN}=2\ \mathrm{V}$, M1 is strongly inverted; zero drain current in a conducting MOSFET requires $V_{DS1}=0$:

$$
V_{OUT}=V_{IN}=2\ \mathrm{V}.
$$

Both source and drain of M1 sit at $2\ \mathrm{V}$ while its bulk is grounded, so $V_{GS1}=5\ \mathrm{V}-2\ \mathrm{V}=3\ \mathrm{V}$ and $V_{SB1}=2\ \mathrm{V}$. Including the body effect, the threshold voltage of M1 is

$$
V_{T1}=V_{T0}+\gamma\Big(\sqrt{2|\phi_F|+V_{SB1}}-\sqrt{2|\phi_F|}\Big)=0.7\ \mathrm{V}+0.4\ \mathrm{V^{1/2}}\big(\sqrt{2.7\ \mathrm{V}}-\sqrt{0.7\ \mathrm{V}}\big)=1.0226\ \mathrm{V}\approx1.023\ \mathrm{V}.
$$

Because $V_{GS1}-V_{T1}=1.9774\ \mathrm{V}>V_{DS1}=0$, M1 is on and operates in the **nonsaturation (triode/ohmic) region** at the $V_{DS1}=0$ edge.

For M2, the gate is at $V_{G2}=V_{OUT}=2\ \mathrm{V}$ and the source, drain, and bulk are all grounded ($V_{SB2}=0$, $V_{DS2}=0$). Hence $V_{T2}=V_{T0}=0.7\ \mathrm{V}$, and $V_{GS2}-V_{T2}=1.3\ \mathrm{V}>V_{DS2}=0$, so M2 is also strongly inverted in the **nonsaturation region**, with its conducting channel shorted to ground at both ends. (The $1\ \mathrm{mV_{rms}}$ ac excitation noted in [Fig. 1] is far smaller than both overdrive voltages, confirming linear small-signal operation.)

### Step 2 — Small-signal resistance of M1

In the Level-1 nonsaturation model,

$$
i_D=K'\frac{W}{L}\left[(v_{GS}-V_T)v_{DS}-\frac{v_{DS}^2}{2}\right].
$$

Differentiating about the operating point $V_{DS1}=0$ gives the small-signal parameters of M1:

$$
g_{m1}=\left.\frac{\partial i_{D1}}{\partial v_{GS1}}\right|_{V_{DS1}=0}=K'\frac{W_1}{L_1}V_{DS1}=0,
$$

$$
g_{mbs1}=\left.\frac{\partial i_{D1}}{\partial v_{BS1}}\right|_{V_{DS1}=0}=-K'\frac{W_1}{L_1}V_{DS1}\frac{\partial V_{T1}}{\partial v_{BS1}}=\eta_1 g_{m1}=0,
$$

where $\eta_1=\gamma/\big(2\sqrt{2|\phi_F|+V_{SB1}}\big)$, and

$$
g_{ds1}=\left.\frac{\partial i_{D1}}{\partial v_{DS1}}\right|_{V_{DS1}=0}=K'\frac{W_1}{L_1}\big(V_{GS1}-V_{T1}-V_{DS1}\big).
$$

Thus the body effect raises the dc threshold $V_{T1}$ (reducing the overdrive $V_{GS1}-V_{T1}$), whereas both small-signal transconductances $g_{m1}$ and $g_{mbs1}$ vanish at $V_{DS1}=0$. Small-signal M1 therefore behaves between $v_{in}$ and $v_{out}$ as a pure resistance:

$$
g_{ds1}=(110\ \mu\mathrm{A/V^2})\left(\frac{2\ \mu\mathrm{m}}{0.8\ \mu\mathrm{m}}\right)(1.9774\ \mathrm{V})=543.78\ \mu\mathrm{S},
\qquad
R_{on1}=\frac{1}{g_{ds1}}=1.8390\ \mathrm{k\Omega}\approx1.84\ \mathrm{k\Omega}.
$$

For M2, its source, drain, and bulk are all at ground, so its small-signal channel conductance and source/drain junction capacitances are shorted out and do not enter the circuit.

### Step 3 — Small-signal capacitances of M1 and M2

In the standard Level-1 (Meyer) capacitance model for a MOSFET in nonsaturation with $L_{eff}=L$, the channel oxide capacitance $C_{ox}WL$ splits equally between source and drain, while the inversion layer shields the bulk from the gate so the intrinsic gate–bulk capacitance is zero and only the field-oxide overlap $\mathrm{CGBO}\cdot L$ remains:

$$
C_{gs}=\frac{1}{2}C_{ox}WL+\mathrm{CGSO}\cdot W,\qquad
C_{gd}=\frac{1}{2}C_{ox}WL+\mathrm{CGDO}\cdot W,\qquad
C_{gb}=\mathrm{CGBO}\cdot L.
$$

**M2 capacitances** ($W_2=4\ \mu\mathrm{m}$, $L_2=4\ \mu\mathrm{m}$): with $C_{ox}W_2L_2=(24.7\times10^{-4}\ \mathrm{F/m^2})(4\ \mu\mathrm{m})(4\ \mu\mathrm{m})=39.52\ \mathrm{fF}$,

$$
C_{gs2}=\frac{39.52\ \mathrm{fF}}{2}+(220\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=19.76\ \mathrm{fF}+0.88\ \mathrm{fF}=20.64\ \mathrm{fF},
$$

$$
C_{gd2}=\frac{39.52\ \mathrm{fF}}{2}+(220\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=20.64\ \mathrm{fF},
$$

$$
C_{gb2}=(700\times10^{-12}\ \mathrm{F/m})(4\ \mu\mathrm{m})=2.80\ \mathrm{fF}.
$$

Since the source, drain, and bulk of M2 are all grounded, all three capacitances connect in parallel from $v_{out}$ to ground:

$$
C_{g2}=C_{gs2}+C_{gd2}+C_{gb2}=39.52\ \mathrm{fF}+1.76\ \mathrm{fF}+2.80\ \mathrm{fF}=44.08\ \mathrm{fF}.
$$

**M1 capacitances** ($W_1=2\ \mu\mathrm{m}$, $L_1=0.8\ \mu\mathrm{m}$): M1's gate is tied to the $5\ \mathrm{V}$ dc supply (an ac ground) and its bulk is grounded. With $C_{ox}W_1L_1=(24.7\times10^{-4}\ \mathrm{F/m^2})(2\ \mu\mathrm{m})(0.8\ \mu\mathrm{m})=3.952\ \mathrm{fF}$:

- $C_{gd1}=\tfrac{1}{2}C_{ox}W_1L_1+\mathrm{CGDO}\cdot W_1=1.976\ \mathrm{fF}+(220\times10^{-12}\ \mathrm{F/m})(2\ \mu\mathrm{m})=1.976\ \mathrm{fF}+0.44\ \mathrm{fF}=2.416\ \mathrm{fF}$. Because it lies between M1's drain ($v_{out}$) and M1's gate (ac ground), $C_{gd1}$ adds directly in parallel with $C_{g2}$ (note that $C_{gd1}=2.42\ \mathrm{fF}$ is larger than M2's source/drain overlap capacitance of $1.76\ \mathrm{fF}$).
- $C_{gs1}=2.416\ \mathrm{fF}$ connects $v_{in}$ to ac ground across the ideal input voltage source, so it has no effect on $v_{out}(s)/v_{in}(s)$.
- $C_{gb1}=\mathrm{CGBO}\cdot L_1=0.56\ \mathrm{fF}$ connects M1's gate (ac ground) to its bulk (ground) and is shorted out.
- The source/drain junction capacitances $C_{bs1}$ and $C_{bd1}$ are neglected as instructed.

Summing all small-signal capacitances connected from $v_{out}$ to ac ground gives

$$
C_{tot}=C_{g2}+C_{gd1}=44.08\ \mathrm{fF}+2.416\ \mathrm{fF}=46.496\ \mathrm{fF}\approx46.5\ \mathrm{fF}.
$$

### Step 4 — Small-signal transfer function and pole frequency

The resulting small-signal circuit consists solely of $R_{on1}$ in series between $v_{in}$ and $v_{out}$, and $C_{tot}$ from $v_{out}$ to ac ground. Because there is no direct capacitive feedthrough between $v_{in}$ and $v_{out}$, the response has no finite zero. Applying KCL at $v_{out}$,

$$
\frac{v_{in}(s)-v_{out}(s)}{R_{on1}}=sC_{tot}v_{out}(s)
\implies
\frac{v_{out}(s)}{v_{in}(s)}=\frac{1}{1+sR_{on1}C_{tot}}=\frac{1}{1+s/\omega_p}.
$$

Evaluating with unrounded intermediate values ($R_{on1}=1.83896\ \mathrm{k\Omega}$, $C_{tot}=46.496\ \mathrm{fF}$):

$$
\tau=R_{on1}C_{tot}=85.50\ \mathrm{ps},
\qquad
\omega_p=\frac{1}{R_{on1}C_{tot}}=1.170\times10^{10}\ \mathrm{rad/s}\approx1.17\times10^{10}\ \mathrm{rad/s},
\qquad
f_p=\frac{\omega_p}{2\pi}=1.86\ \mathrm{GHz}.
$$

Hence

$$
\frac{v_{out}(s)}{v_{in}(s)}=\frac{1}{1+s/(1.17\times10^{10}\ \mathrm{rad/s})},
$$

a single-pole low-pass transfer function with unity dc gain.

For comparison, the table below lists the pole frequency under several standard hand-analysis capacitance approximations (all using $R_{on1}=1.839\ \mathrm{k\Omega}$):

| Capacitance model at $v_{out}$ | $C$ (fF) | $\tau = R_{on1}C$ (ps) | $\omega_p$ (rad/s) | $f_p$ (GHz) |
|---|---:|---:|---:|---:|
| Complete Level-1 model ($C_{g2} + C_{gd1}$) | $46.50$ | $85.5$ | $1.17\times10^{10}$ | $1.86$ |
| M2 gate only ($C_{g2}$, neglecting $C_{gd1}$) | $44.08$ | $81.1$ | $1.23\times10^{10}$ | $1.96$ |
| M2 oxide + S/D overlaps (neglecting $C_{gd1}$ and $\mathrm{CGBO}$) | $41.28$ | $75.9$ | $1.32\times10^{10}$ | $2.10$ |
| M2 gate-oxide only ($C_{ox}W_2L_2$) | $39.52$ | $72.7$ | $1.38\times10^{10}$ | $2.19$ |

Including M1's $C_{gd1}$ lowers $\omega_p$ by $5.2\%$ relative to the M2-only estimate. In a physical layout where M1's drain–bulk junction capacitance $C_{bd1}$ is nonzero, the actual $-3\ \mathrm{dB}$ bandwidth would be slightly lower still.
