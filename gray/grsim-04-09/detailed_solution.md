# Detailed solution - grsim-04-09

In the Wilson current mirror, the diode-connected transistor $Q_3$ and transistor $Q_1$ form a current mirror that senses $Q_2$'s emitter current and pulls an equal current from the input node (node $n$). This shunt–series negative feedback suppresses variations in $Q_2$'s emitter current, boosting the output resistance to order $\beta_0 r_{o2}/2$ and canceling the first-order $1/\beta_F$ DC current error. Below we solve the DC bias, derive $R_o$ by small-signal nodal analysis, evaluate the 5-V variation and $\beta_F$ sensitivity by hand, and verify every item in ngspice with the full device model.

### Step 1 — DC operating region and bias

For $V_{OUT} \gtrsim V_{BE} + V_{CE(\mathrm{sat})} \approx 0.9\ \mathrm{V}$, $Q_2$'s base–collector junction is reverse-biased while $Q_1$ has $V_{CE1} = 2V_{BE}$ and $Q_3$ has $V_{CE3} = V_{BE}$, so all three identical npn transistors operate in the forward-active region. Node $n$ ($Q_2$'s base) sits two $V_{BE}$ drops above ground. Starting with $I_C \approx 1\ \mathrm{mA}$ and ignoring the Early effect and $r_b$ for the hand calculation,

$$
V_{BE} = V_T\ln\frac{I_C}{I_S} = (26\ \mathrm{mV})\ln\frac{1\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.677\ \mathrm{V},
\qquad
I_{IN} = \frac{15\ \mathrm{V} - 2(0.677\ \mathrm{V})}{13.7\ \mathrm{k\Omega}} = 0.996\ \mathrm{mA}.
$$

To relate $I_{OUT}$ to $I_{IN}$, apply KCL at node $b$ (the emitter of $Q_2$) and node $n$. Since $Q_1$ and $Q_3$ share the same $V_{BE}$, $I_{C1} = I_{C3} = I_C$ and $I_{B1} = I_{B3} = I_C/\beta_F$:

$$
I_{E2} = I_{C3} + I_{B1} + I_{B3} = I_C\left(1 + \frac{2}{\beta_F}\right),
\qquad
I_{OUT} = I_{C2} = \frac{\beta_F}{\beta_F+1}I_{E2} = I_C\frac{\beta_F+2}{\beta_F+1},
$$

$$
I_{IN} = I_{C1} + I_{B2} = I_C + \frac{I_{E2}}{\beta_F+1} = I_C\frac{\beta_F^2 + 2\beta_F + 2}{\beta_F(\beta_F+1)}.
$$

Taking the ratio yields the Wilson current-transfer relation:

$$
I_{OUT} = I_{IN}\frac{\beta_F^2 + 2\beta_F}{\beta_F^2 + 2\beta_F + 2}
= I_{IN}\left[1 - \frac{2}{\beta_F^2 + 2\beta_F + 2}\right] = 0.996\ \mathrm{mA}.
$$

At $\beta_F = 200$, the current-ratio error is only $-2/40402 = -0.005\%$ (an exact iteration with $V_{BE1}, V_{BE2}$ gives $I_{IN} = 0.9961\ \mathrm{mA}$ and $I_{OUT} = 0.9961\ \mathrm{mA}$).

### Step 2 — Small-signal parameters

Using $I_C = 0.996\ \mathrm{mA}$, $\beta_0 = 200$, $V_A = 130\ \mathrm{V}$, $V_T = 26\ \mathrm{mV}$, and $r_b = 0$, $r_\mu \to \infty$:

$$
r_{o1} = r_{o2} = \frac{V_A}{I_C} = \frac{130\ \mathrm{V}}{0.996\ \mathrm{mA}} = 130.5\ \mathrm{k\Omega},
\qquad
r_{\pi2} = \frac{\beta_0 V_T}{I_C} = 5.22\ \mathrm{k\Omega},
\qquad
g_m = \frac{I_C}{V_T} = 38.3\ \mathrm{mS},
$$

$$
R_n = R \parallel r_{o1} = 13.7\ \mathrm{k\Omega} \parallel 130.5\ \mathrm{k\Omega} = 12.40\ \mathrm{k\Omega}.
$$

Here $R_n$ is the total resistance from the input node $n$ to AC ground outside $Q_2$. Node $b$ ($Q_2$'s emitter) is clamped to AC ground through diode-connected $Q_3$ with impedance $\approx 1/g_{m3} = 26.1\ \Omega$, so its small-signal voltage $v_b$ is much smaller than $v_n$ and $v_x$.

### Step 3 — Output resistance

Apply a small-signal test voltage $v_x$ at $Q_2$'s collector (the output node) that injects test current $i_t$, and let $i_{b2}$ be the small-signal current entering $Q_2$'s base. $Q_2$'s emitter current $i_{e2} = i_t + i_{b2}$ enters node $b$ (diode $Q_3$ plus the bases of $Q_1$ and $Q_3$). Neglecting the $2/\beta_0$ mirror loss and $r_{o3}$ at node $b$, $Q_1$ mirrors $i_{e2}$ and pulls $i_{c1} \approx i_t + i_{b2}$ from node $n$. Because $|v_b| \approx |i_{e2}|/g_{m3} \ll |r_{\pi2}i_{b2}|$, we have $v_n = v_b + r_{\pi2}i_{b2} \approx r_{\pi2}i_{b2}$. Writing KCL at node $n$:

$$
\frac{v_n}{R_n} + i_{c1} + i_{b2} = 0
\;\Rightarrow\;
i_{b2}\left(\frac{r_{\pi2}}{R_n} + 2\right) = -i_t
\;\Rightarrow\;
i_{b2} = -\frac{i_t}{2 + r_{\pi2}/R_n}.
$$

Now write KCL at $Q_2$'s collector, where $i_t$ equals the dependent collector current $g_{m2}v_{be2} = \beta_0 i_{b2}$ plus the current $(v_x - v_b)/r_{o2} \approx v_x/r_{o2}$ through $r_{o2}$:

$$
i_t = \beta_0 i_{b2} + \frac{v_x}{r_{o2}}
\;\Rightarrow\;
v_x = r_{o2}(i_t - \beta_0 i_{b2}).
$$

Substituting $i_{b2}$ gives the output resistance:

$$
R_o = \frac{v_x}{i_t} = r_{o2}\left[1 + \frac{\beta_0}{2 + r_{\pi2}/R_n}\right]
= 130.5\ \mathrm{k\Omega}\left[1 + \frac{200}{2 + 5.22/12.40}\right]
= 130.5\ \mathrm{k\Omega}\left[1 + \frac{200}{2.421}\right]
= 10.9\ \mathrm{M\Omega}.
$$

(Solving the full three-node small-signal KCL system without neglecting $v_b$, $r_{\pi1}$, $r_{\pi3}$, or $r_{o3}$ yields $R_o = 10.86\ \mathrm{M\Omega}$, agreeing to $0.5\%$.) With an ideal current source feeding node $n$ ($R_n \to \infty$), this reduces to the familiar $\beta_0 r_{o2}/2 \approx 13.1\ \mathrm{M\Omega}$. The finite $13.7\ \mathrm{k\Omega}$ bias resistor shunts part of the base-current variation away from $Q_2$, lowering the feedback boost slightly.

### Step 4 — Change of $I_{OUT}$ for a 5-V change in $V_{OUT}$

$$
\frac{\Delta I_{OUT}}{I_{OUT}} = \frac{\Delta V_{OUT}}{R_o I_{OUT}}
= \frac{5\ \mathrm{V}}{(10.9\ \mathrm{M\Omega})(0.996\ \mathrm{mA})} = 0.046\%
$$

(using the ideal-input-source value $13.1\ \mathrm{M\Omega}$ would give $0.038\%$).

### Step 5 — $\beta_F$ sensitivity (hand)

When $\beta_F$ is reduced by $50\%$ to $\beta_F = 100$, the Wilson mirror error term becomes $-2/(100^2 + 200 + 2) = -2/10202 = -0.020\%$, so the DC output current drops by only $0.020\% - 0.005\% = 0.015\%$. Because the feedback cancels the first-order $1/\beta_F$ base-current error, the residual sensitivity is only of order $2/\beta_F^2$.

By contrast, $R_o$ depends strongly on $\beta_0$: at $\beta_0 = 100$, $r_{\pi2}$ halves to $2.61\ \mathrm{k\Omega}$ ($r_{\pi2}/R_n = 0.211$), so

$$
R_o \approx 130.5\ \mathrm{k\Omega}\left[1 + \frac{100}{2 + 0.211}\right] = 6.0\ \mathrm{M\Omega}
$$

(a drop slightly less than $2\times$ because the smaller $r_{\pi2}$ reduces the shunting factor $r_{\pi2}/R_n$).

### Step 6 — SPICE verification

```spice
* grsim-04-09 Wilson current mirror (full model)
VCC  vcc 0 15
R    vcc n 13.7k
Q1   n b 0 npn
Q3   b b 0 npn
Q2   out n b npn
VOUT out 0 5
.model npn npn is=5e-15 bf=200 vaf=130 rb=200 tf=0.35n cje=1p cjc=0.3p cjs=3p
.control
op
tf v(b) VOUT
print all
dc VOUT 0 15 2m
let iout = -i(VOUT)
wrdata iv.txt iout
.endc
.end
```

The simulation is run at ngspice's default temperature ($27\ ^\circ\mathrm{C}$, $V_T = 25.86\ \mathrm{mV}$; setting $T = 28.57\ ^\circ\mathrm{C}$ for $V_T = 26.00\ \mathrm{mV}$ changes $R_o$ by less than $0.1\%$) and repeated with `bf=100`. The `.tf` input impedance at `VOUT = 5 V` gives the small-signal output resistance $R_o$.

| Quantity | Hand | ngspice ($\beta_F = 200$) | ngspice ($\beta_F = 100$) |
|---|---|---|---|
| $I_{OUT}$ at $5\ \mathrm{V}$ | $0.996\ \mathrm{mA}$ | $0.9917\ \mathrm{mA}$ | $0.9917\ \mathrm{mA}$ |
| $R_o$ at $5\ \mathrm{V}$ | $10.9\ \mathrm{M\Omega}$ | $11.4\ \mathrm{M\Omega}$ | $6.3\ \mathrm{M\Omega}$ |
| $\Delta I_{OUT}/I_{OUT}$ ($5 \to 10\ \mathrm{V}$) | $0.046\%$ | $0.043\%$ | $0.077\%$ |
| $I_{OUT}$ shift ($\beta_F: 200 \to 100$) | $-0.015\%$ | — (reference) | $-0.021\%$ at $2\ \mathrm{V}$; $+0.001\%$ at $5\ \mathrm{V}$; $+0.035\%$ at $10\ \mathrm{V}$ |

![ngspice IOUT versus VOUT of the Wilson mirror from 0 to 15 V for BF = 200 and BF = 100, with active-region inset](/q/grsim-04-09/solution-iv.svg)

Key observations from the SPICE comparison:

- **Output resistance and 5-V variation:** $R_o$ ($11.4\ \mathrm{M\Omega}$) and $\Delta I_{OUT}/I_{OUT}$ ($0.043\%$) agree with hand analysis within $5\%$. SPICE predicts a slightly higher $R_o$ because at $V_{OUT} = 5\ \mathrm{V}$ ($V_{CB2} = 3.65\ \mathrm{V}$), the Gummel–Poon Early factor raises both $r_{o2} = (V_A + V_{CB2})/I_{C2} \approx 134.8\ \mathrm{k\Omega}$ and the effective small-signal current gain $\beta_{0,2} = \beta_F(1 + V_{CB2}/V_A) \approx 205.6$.
- **DC output current:** $I_{OUT} = 0.9917\ \mathrm{mA}$ is about $0.4\%$ below the hand value ($0.996\ \mathrm{mA}$). Because $Q_1$ operates at $V_{CE1} = 2V_{BE}$ while $Q_3$ operates at $V_{CE3} = V_{BE}$, the Early effect makes $I_{C1}/I_{C3} \approx 1 + V_{BE}/V_A \approx 1.0052$, lowering $I_{OUT}$ relative to $I_{IN} = 0.9966\ \mathrm{mA}$; $r_b = 200\ \Omega$ also shifts $V_n$ slightly upward.
- **$\beta_F$ sensitivity:** In both hand analysis and SPICE, $I_{OUT}$ is extraordinarily insensitive to a $-50\%$ change in $\beta_F$. Just above the knee ($V_{OUT} = 1\ \mathrm{V}$), SPICE gives $-0.029\%$ (the $-0.015\%$ Wilson term plus a $-0.013\%$ drop in $I_{IN}$ caused by doubled base current across $r_b = 200\ \Omega$). As $V_{OUT}$ increases, the smaller $R_o$ at $\beta_F = 100$ ($6.3\ \mathrm{M\Omega}$ vs. $11.4\ \mathrm{M\Omega}$) gives a steeper slope ($0.159\ \mu\mathrm{A/V}$ vs. $0.088\ \mu\mathrm{A/V}$ at $5\ \mathrm{V}$), so the two curves cross near $4.9\ \mathrm{V}$ (shown in the inset): the net shift is $-0.021\%$ at $2\ \mathrm{V}$, $+0.001\%$ at $5\ \mathrm{V}$, and $+0.035\%$ at $10\ \mathrm{V}$.
- **Large-signal $I_{OUT}$–$V_{OUT}$ curve ($0$ to $15\ \mathrm{V}$):** Above the knee near $0.85\ \mathrm{V}$ ($\approx V_{BE} + V_{CE(\mathrm{sat})}$), $I_{OUT}$ stays flat around $0.992\ \mathrm{mA}$ up to $15\ \mathrm{V}$, with a local slope of $0.088\ \mu\mathrm{A/V}$ at $5\ \mathrm{V}$ and an average slope of $0.085\ \mu\mathrm{A/V}$ across $5\text{–}10\ \mathrm{V}$ (and $1\text{–}15\ \mathrm{V}$) for $\beta_F = 200$ ($0.159\ \mu\mathrm{A/V}$ local at $5\ \mathrm{V}$, $0.153\ \mu\mathrm{A/V}$ average for $\beta_F = 100$). Below the knee, $Q_2$ enters saturation and $I_{OUT}$ drops steeply, crossing zero at $0.67\ \mathrm{V}$. Below $0.67\ \mathrm{V}$, $Q_2$'s base–collector junction becomes forward-biased and carries the entire bias-resistor current out of the output terminal; at $V_{OUT} = 0$, $V_n \approx 0.674\ \mathrm{V} + I_{B2}r_b \approx 0.88\ \mathrm{V}$, giving $I_{OUT} = -(15 - 0.88)/13.7\ \mathrm{k\Omega} = -1.03\ \mathrm{mA}$.
