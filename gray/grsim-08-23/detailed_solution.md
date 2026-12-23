# Detailed solution - grsim-08-23

$M_2$ and $R_1$ set a reference current that $M_3$ and $M_5$ mirror into the drains of $M_1$ and $M_6$. Because $V_{GD6}=0$, the drain of $M_1$ and the output are at the same dc voltage, so $M_4$ has $V_{DS4}=0$: it carries no dc current and acts as a linear resistor whose value is set by $V_c$. First solve the bias. Then find $M_4$'s resistance (with body effect), derive the gain and output resistance from exact nodal equations (noting the shunt-shunt feedback interpretation), and compare with ngspice. Finally, analyze the complete large-signal transfer characteristic for both control voltages.

### Step 1 — Bias currents

$M_2$ is diode-connected and saturated, with $\tfrac12\mu_pC_{ox}(W/L)_2=\tfrac12(30\ \mu\mathrm{A/V^2})(20/1)=300\ \mu\mathrm{A/V^2}$ and $V_{BS2}=0$. Equating $I_{D2}$ to the current in $R_1=10\ \mathrm{k}\Omega$ gives

$$
300\ \mu\mathrm{A/V^2}\,(V_{SG2}-0.8)^2=\frac{5-V_{SG2}}{10\ \mathrm{k\Omega}}\ \Rightarrow\ 3(V_{SG2}-0.8)^2+(V_{SG2}-0.8)-4.2=0,
$$

whose positive root is

$$
V_{SG2}=1.8282\ \mathrm{V}\ (\approx1.83\ \mathrm{V}),\qquad I_{D2}=\frac{5-1.8282}{10\ \mathrm{k\Omega}}=317.18\ \mu\mathrm{A}\ (\approx317\ \mu\mathrm{A}).
$$

$M_3$ and $M_5$ have the same $W/L=20/1$ and $V_{SG}$ as $M_2$, with $V_{BS}=0$ and $\lambda_p=0$, so they mirror $I_{D2}$ identically ($I_{D3}=I_{D5}=317.18\ \mu\mathrm{A}$), provided they remain saturated ($V_{SD}\ge V_{SG2}-|V_{tp}|=1.028\ \mathrm{V}$, i.e., drain voltage $\le3.972\ \mathrm{V}$).

Because the bias value of $V_i$ is adjusted for $V_{GD6}=0$, node $a$ ($M_1$ drain / $M_6$ gate) is at the same dc potential as the output node $o$. Hence $V_{DS4}=0$ and $I_{D4}=0$. All of $M_3$'s current flows into $M_1$, and all of $M_5$'s current flows into $M_6$. With $\tfrac12\mu_nC_{ox}(W/L)_{1,6}=\tfrac12(60\ \mu\mathrm{A/V^2})(20/1)=600\ \mu\mathrm{A/V^2}$:

$$
I_{D1}=I_{D6}=317.18\ \mu\mathrm{A},\qquad V_{GS1}=V_{GS6}=0.8+\sqrt{\frac{317.18\ \mu\mathrm{A}}{600\ \mu\mathrm{A/V^2}}}=1.5271\ \mathrm{V}.
$$

Thus the operating point is $V_i=V_a=V_o=1.5271\ \mathrm{V}$ ($\approx1.53\ \mathrm{V}$). Checking regions: $M_1$ and $M_6$ have $V_{DS}=V_{GS}>V_{GS}-V_{tn}=0.7271\ \mathrm{V}$ (saturated), and $M_3$ and $M_5$ have $V_{SD}=5-1.5271=3.473\ \mathrm{V}>1.028\ \mathrm{V}$ (saturated). $I_{D4}=0$.

### Step 2 — $M_4$ as a controlled resistor

In the triode region, $I_{D4}=\mu_nC_{ox}(W/L)_4[(V_{GS4}-V_{t4})V_{DS4}-\tfrac12V_{DS4}^2]$. At $V_{DS4}=0$, both $\partial I_{D4}/\partial V_{G4}$ and $\partial I_{D4}/\partial V_{B4}$ are proportional to $V_{DS4}$ and vanish ($g_{m4}=g_{mb4}=0$), so $M_4$ behaves purely as a symmetric two-terminal small-signal resistor:

$$
R_4=\frac{1}{\mu_nC_{ox}(W/L)_4(V_{GS4}-V_{t4})},\qquad \mu_nC_{ox}(W/L)_4=(60\ \mu\mathrm{A/V^2})(5/2)=150\ \mu\mathrm{A/V^2}.
$$

Both channel terminals sit at $V_{SB4}=1.5271\ \mathrm{V}$ above the grounded body, so the threshold voltage includes the body effect:

$$
V_{t4}=0.8+0.5\left(\sqrt{0.6+1.5271}-\sqrt{0.6}\right)=1.1419\ \mathrm{V}\ (\approx1.14\ \mathrm{V}).
$$

Evaluating $R_4$ with unrounded intermediate values:

| $V_c$ | $V_{GS4}-V_{t4}=V_c-V_o-V_{t4}$ | $R_4$ |
|---|---|---|
| 3 V | $3-1.5271-1.1419=0.3310\ \mathrm{V}$ | $20.14\ \mathrm{k\Omega}$ |
| 4 V | $4-1.5271-1.1419=1.3310\ \mathrm{V}$ | $5.009\ \mathrm{k\Omega}$ |

Ignoring the body effect would give $V_{t4}=0.8\ \mathrm{V}$ and much smaller resistances ($9.91\ \mathrm{k}\Omega$ and $3.99\ \mathrm{k}\Omega$, leading to incorrect gains of about 7.6 and 2.5).

### Step 3 — Small-signal gain and output resistance

Using the unrounded bias current and overdrive,

$$
g_{m1}=g_{m6}=\frac{2I_D}{V_{GS}-V_{tn}}=\frac{2(317.18\ \mu\mathrm{A})}{0.72707\ \mathrm{V}}=0.8725\ \mathrm{mS}.
$$

With $\lambda_n=\lambda_p=0$, $M_3$ and $M_5$ are small-signal open circuits, and $M_1$, $M_6$ have infinite output resistance. Let $v_a$ be the small-signal voltage at the drain of $M_1$ (gate of $M_6$). Writing KCL at node $a$ and at the output node $o$ gives:

$$
\begin{aligned}
a:&\quad g_{m1}v_i+\frac{v_a-v_o}{R_4}=0\ \Longrightarrow\ \frac{v_o-v_a}{R_4}=g_{m1}v_i,\\
o:&\quad g_{m6}v_a+\frac{v_o-v_a}{R_4}=0 .
\end{aligned}
$$

Substituting the first equation into the second yields $v_a=-(g_{m1}/g_{m6})v_i=-v_i$, and then $v_o=v_a+g_{m1}R_4v_i$:

$$
\frac{v_o}{v_i}=g_{m1}\left(R_4-\frac{1}{g_{m6}}\right)=g_{m1}R_4-1 .
$$

Computing with unrounded intermediate values:

| $V_c$ | $g_{m1}R_4$ | $v_o/v_i$ |
|---|---|---|
| 3 V | 17.57 | 16.57 ($\approx16.6$) |
| 4 V | 4.370 | 3.370 ($\approx3.37$) |

The gain is non-inverting because $M_1$ inverts into node $a$ and $M_6$ inverts a second time.

For the output resistance, short the input ($v_i=0$) and inject a test current $i_t$ into node $o$. Then $M_1$ carries no small-signal current, so KCL at node $a$ forces $(v_a-v_o)/R_4=0 \Rightarrow v_a=v_o$. Thus $M_6$ acts as a diode-connected device carrying $i_t=g_{m6}v_o$, and

$$
R_{\text{out}}=\frac{v_o}{i_t}=\frac{1}{g_{m6}}=1.146\ \mathrm{k\Omega}\ (\approx1.15\ \mathrm{k\Omega}),
$$

independent of $V_c$.

*(Feedback note: $M_4$ forms shunt–shunt feedback around $M_6$ with feedback factor $f=-1/R_4$ and two-port loop gain $T=g_{m6}R_4$. Because $\lambda=0$ makes the unilateral two-port forward-transmission omission $y_{21f}=-1/R_4$ noticeable at low loop gain, exact nodal analysis is both simpler and exact; the unilateral two-port approximation $a/(1+T)$ would give $v_o/v_i=(g_mR_4)^2/(1+g_mR_4)\approx16.6$ / $3.56$ and $R_{\text{out}}=R_4/(1+g_mR_4)\approx1.08\ \mathrm{k\Omega}$ / $0.93\ \mathrm{k\Omega}$.)*

### Step 4 — SPICE comparison

Level-1 models with the given $\mu C_{ox}$, $V_t$, $\lambda=0$, $\gamma_n=0.5\ \mathrm{V^{1/2}}$, and $2\phi_f=0.6\ \mathrm{V}$ (`phi=0.6`) are used, with all bodies tied to their supply rails (NMOS to ground, PMOS to $V_{DD}$). Setting $V_i=1.527068\ \mathrm{V}$ places the circuit directly at $V_{GD6}=0$. Small-signal gain and output resistance are obtained via `.tf v(o) Vi` (verified identically with `.ac`).

```spice
* grsim-08-23 variable-gain amplifier
.model nm nmos level=1 kp=60u vto=0.8 lambda=0 gamma=0.5 phi=0.6
.model pm pmos level=1 kp=30u vto=-0.8 lambda=0 gamma=0.5 phi=0.6
VDD vdd 0 5
M2 g2 g2 vdd vdd pm w=20u l=1u
R1 g2 0 10k
M3 a g2 vdd vdd pm w=20u l=1u
M5 o g2 vdd vdd pm w=20u l=1u
M1 a in 0 0 nm w=20u l=1u
M6 o a 0 0 nm w=20u l=1u
M4 o vc a 0 nm w=5u l=2u
Vc vc 0 3
Vi in 0 dc 1.527068 ac 1
.control
op
print v(a) v(o) @m1[id] @m2[id] @m3[id] @m4[id] @m5[id] @m6[id] @m4[gds]
tf v(o) Vi
print transfer_function output_impedance_at_v(o)
alter Vc dc=4
op
print @m4[gds]
tf v(o) Vi
print transfer_function output_impedance_at_v(o)
alter Vc dc=3
dc Vi 0 3 0.5m
alter Vc dc=4
dc Vi 0 3 0.5m
quit
.endc
.end
```

| Quantity | Hand (unrounded) | ngspice |
|---|---|---|
| $I_{D1}$, $I_{D2}$, $I_{D3}$, $I_{D5}$, $I_{D6}$ | 317.2 µA | 317.2 µA |
| $I_{D4}$ | 0 | $-0.28\ \mathrm{nA}\ (\approx 0)$ |
| $V_a$, $V_o$ | 1.5271 V | 1.5271 V |
| $R_4$, $V_c=3\ \mathrm{V}$ / $4\ \mathrm{V}$ | 20.14 kΩ / 5.009 kΩ | 20.14 kΩ / 5.009 kΩ |
| Gain $v_o/v_i$, $V_c=3\ \mathrm{V}$ | 16.57 | 16.57 |
| Gain $v_o/v_i$, $V_c=4\ \mathrm{V}$ | 3.370 | 3.370 |
| $R_{\text{out}}$ (both $V_c$) | 1.146 kΩ | 1.146 kΩ |

Hand calculations and level-1 ngspice agree to four significant figures.

### Step 5 — Large-signal transfer characteristic

![Output voltage Vo versus input voltage Vi from 0 to 3 V for Vc = 3 V (solid blue) and Vc = 4 V (dashed orange): both pass through (1.527 V, 1.527 V) with slopes 16.6 and 3.37; low-Vi floors are 0.15 V (3 V) and 0.69 V (4 V); at large Vi, Vc = 3 V peaks at 4.84 V and sags to 4.37 V, while Vc = 4 V peaks at 4.16 V and falls back to 1.12 V](/q/grsim-08-23/solution-transfer.svg)

- **Low $V_i$ ($V_i\le0.8\ \mathrm{V}$, $M_1$ off).** With $M_1$ cut off, $M_3$'s current flows left-to-right through $M_4$ into node $o$, where $M_6$ sinks the sum $I_{D3}+I_{D5}$ in the triode region:
  - For $V_c=3\ \mathrm{V}$, $M_4$ (with source at $V_o=0.154\ \mathrm{V}$ and $V_{GS4}-V_{t4}=2.00\ \mathrm{V}$) saturates at $300\ \mu\mathrm{A}<317\ \mu\mathrm{A}$, pushing $M_3$ into triode and pulling $V_a$ all the way up to $4.21\ \mathrm{V}$. Driven hard at its gate, $M_6$ sinks $617\ \mu\mathrm{A}$ with only $V_o=0.154\ \mathrm{V}$ ($\approx0.15\ \mathrm{V}$).
  - For $V_c=4\ \mathrm{V}$, $M_4$ conducts much more strongly in triode and passes the full $317\ \mu\mathrm{A}$ with a smaller voltage drop, holding $V_a$ much lower at $1.91\ \mathrm{V}$. Because $M_6$'s gate overdrive is smaller ($1.11\ \mathrm{V}$), $M_6$ requires a larger $V_{DS6}$ to sink $634\ \mu\mathrm{A}$, so the low-$V_i$ output settles higher at $V_o=0.685\ \mathrm{V}$ ($\approx0.69\ \mathrm{V}$).
- **Around the operating point ($V_i=V_o=1.527\ \mathrm{V}$).** Both curves pass through $(1.527\ \mathrm{V},\ 1.527\ \mathrm{V})$ with the small-signal slopes found above ($16.6$ and $3.37$). The higher-gain $V_c=3\ \mathrm{V}$ setting has a much narrower linear input range: because $V_{GS4}-V_{t4}=0.331\ \mathrm{V}$ is small and $V_o$ rises steeply, $M_4$ pinches off into saturation at $V_i\approx1.537\ \mathrm{V}$ (just $10\ \mathrm{mV}$ above the operating point, where $V_o$ jumps abruptly from $\approx1.83\ \mathrm{V}$ to $\approx4.16\ \mathrm{V}$), keeping the slope within $\pm20\%$ of $16.6$ only over roughly $1.524\text{–}1.530\ \mathrm{V}$. For $V_c=4\ \mathrm{V}$, $M_4$ remains in triode up to $V_i\approx1.746\ \mathrm{V}$, keeping the slope within $\pm20\%$ of $3.37$ over roughly $1.47\text{–}1.58\ \mathrm{V}$.
- **Large $V_i$.** As $V_i$ increases further, $M_1$ pulls node $a$ below $V_{tn}=0.8\ \mathrm{V}$ and $M_6$ turns off ($V_i>1.64\ \mathrm{V}$ for $V_c=3\ \mathrm{V}$, $V_i>1.86\ \mathrm{V}$ for $V_c=4\ \mathrm{V}$). All of $M_5$'s current must then flow through $M_4$ into $M_1$, so $V_o$ settles where $M_4$ can conduct $I_{D5}$:
  - **$V_c=3\ \mathrm{V}$.** After peaking at $4.84\ \mathrm{V}$ near $V_i=1.61\ \mathrm{V}$ (as $M_6$ turns off), $M_4$ remains saturated with a current below $317\ \mu\mathrm{A}$. For example, at $V_i=3\ \mathrm{V}$, node $a$ sits at $0.235\ \mathrm{V}$, giving $V_{t4}=0.870\ \mathrm{V}$, $V_{GS4}-V_{t4}=1.90\ \mathrm{V}$, and $I_{D4}=\tfrac12(150\ \mu\mathrm{A/V^2})(1.90)^2=270\ \mu\mathrm{A}<317\ \mu\mathrm{A}$. Hence $M_5$ stays in triode and the output sags only slowly to $4.37\ \mathrm{V}$ at $V_i=3\ \mathrm{V}$ (and continues smoothly to $4.12\ \mathrm{V}$ at $V_i=5\ \mathrm{V}$ with no further region transitions).
  - **$V_c=4\ \mathrm{V}$.** At $V_i\approx1.746\ \mathrm{V}$, $M_4$ enters saturation and (since $\lambda=0$) $V_o$ jumps steeply into $M_5$'s triode region, peaking at $4.16\ \mathrm{V}$ near $V_i=1.78\ \mathrm{V}$. As $V_a$ drops further, $M_4$'s saturation current increases until $I_{D4}+I_{D6}$ reaches $317\ \mu\mathrm{A}$ again at $V_i\approx1.819\ \mathrm{V}$, where $M_5$ re-enters saturation and $M_4$ drops steeply back into triode. At $V_i=3\ \mathrm{V}$ ($V_a=0.255\ \mathrm{V}$, $V_{GS4}-V_{t4}=2.87\ \mathrm{V}$), $M_4$ passes the full $317\ \mu\mathrm{A}$ in triode with only $V_{DS4}=0.868\ \mathrm{V}$ across it, pulling the output down to $V_o=0.255+0.868=1.12\ \mathrm{V}$ (continuing smoothly to $0.93\ \mathrm{V}$ at $V_i=5\ \mathrm{V}$).

The transfer characteristic is non-inverting around the operating point, but strongly non-monotonic over the full input range, especially for $V_c=4\ \mathrm{V}$.
