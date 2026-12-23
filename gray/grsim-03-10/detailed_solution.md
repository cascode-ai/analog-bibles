# Detailed solution - grsim-03-10

Find the dc currents by walking down from the 5-V input through the two base–emitter drops, verifying forward-active operation and accounting for the current the 1-kΩ resistor draws from $Q_1$'s emitter. Then build the small-signal model from the emitter of $Q_2$ backward: the impedance seen at each emitter is reflected to the base by $\beta_0+1$. Finally compare with ngspice operating-point and `.tf` results, with and without the model's $r_b$ and Early effect.

### Step 1 — DC bias

Assuming both transistors are forward-active with $V_{BE(\text{on})}=0.7\ \mathrm{V}$, the emitter nodes sit one and two base–emitter drops below the 5-V dc input:

$$
V_{E1}=V_{B2}=5\ \mathrm{V}-0.7\ \mathrm{V}=4.3\ \mathrm{V},\qquad V_O=V_{E2}=4.3\ \mathrm{V}-0.7\ \mathrm{V}=3.6\ \mathrm{V}.
$$

Since both collectors are tied to $V_{CC}=10\ \mathrm{V}$, we have $V_{CE1}=10-4.3=5.7\ \mathrm{V}>0$ ($V_{CB1}=5.0\ \mathrm{V}>0$) and $V_{CE2}=10-3.6=6.4\ \mathrm{V}>0$ ($V_{CB2}=5.7\ \mathrm{V}>0$), confirming that both $Q_1$ and $Q_2$ operate in the forward-active region.

The current in the 50-Ω load resistor is

$$
I_{50}=\frac{3.6\ \mathrm{V}}{50\ \Omega}=72.0\ \mathrm{mA}.
$$

The 1-kΩ resistor is connected across $V_{BE2}$, so it carries $0.7\ \mathrm{V}/1\ \mathrm{k\Omega}=0.7\ \mathrm{mA}$ into the output node. Applying KCL at the output node and at $Q_1$'s emitter (with $\beta_F=200$):

$$
\begin{aligned}
I_{E2}&=72.0-0.7=71.3\ \mathrm{mA},&I_{C2}&=\tfrac{200}{201}I_{E2}=70.9\ \mathrm{mA},&I_{B2}&=\tfrac{I_{E2}}{201}=0.355\ \mathrm{mA},\\
I_{E1}&=I_{B2}+0.7\ \mathrm{mA}=1.055\ \mathrm{mA},&I_{C1}&=\tfrac{200}{201}I_{E1}=1.05\ \mathrm{mA}.&&
\end{aligned}
$$

Without the 1-kΩ resistor, $I_{C1}$ would be only $I_{C2}/\beta_F \approx 0.355\ \mathrm{mA}$; the resistor increases $Q_1$'s bias current by about a factor of three.

### Step 2 — Small-signal parameters

Using $g_m=I_C/V_T$ and $r_\pi=\beta_0/g_m$ with $V_T=26\ \mathrm{mV}$, $\beta_0=200$, and unrounded dc currents ($I_{C1}=1.0495\ \mathrm{mA}$, $I_{C2}=70.945\ \mathrm{mA}$):

| | $I_C$ | $g_m$ | $r_\pi$ |
|---|---|---|---|
| $Q_1$ | 1.05 mA | 40.4 mA/V | 4.95 kΩ |
| $Q_2$ | 70.9 mA | 2.73 A/V | 73.3 Ω |

### Step 3 — Input resistance and voltage gain

Neglecting $r_\mu$, $r_b$, and $r_o$, both $r_{\pi2}$ and the 1-kΩ resistor connect between $Q_1$'s emitter (node $e_1$) and the output node $v_o$, forming the parallel combination

$$
R_p=r_{\pi2}\parallel 1\ \mathrm{k\Omega}=\frac{73.30\times 1000}{73.30+1000}=68.3\ \Omega.
$$

Let $i$ be the total small-signal emitter current leaving $Q_1$; it flows through $R_p$ so $v_{\pi2}=iR_p$, and $Q_2$'s collector current adds $g_{m2}v_{\pi2}=g_{m2}R_p\,i$ into $v_o$. The total current into the 50-Ω resistor is therefore $(1+g_{m2}R_p)\,i$, giving the impedance at $Q_1$'s emitter:

$$
Z_1=R_p+50\ \Omega\,(1+g_{m2}R_p)\approx 68.3\ \Omega+50\ \Omega\,(1+186.3)=9.44\ \mathrm{k\Omega},
$$

and reflecting $Z_1$ through $Q_1$ (retaining unrounded values $r_{\pi1}=4.955\ \mathrm{k\Omega}$, $Z_1=9.435\ \mathrm{k\Omega}$):

$$
R_i=r_{\pi1}+(\beta_0+1)Z_1=4.955\ \mathrm{k\Omega}+201(9.435\ \mathrm{k\Omega})=1.90\ \mathrm{M\Omega}.
$$

The base current of $Q_1$ is $v_i/R_i$; its emitter current $(\beta_0+1)v_i/R_i$ enters $Z_1$, of which the part across the 50-Ω load producing $v_o$ is $50\ \Omega\,(1+g_{m2}R_p)=9.37\ \mathrm{k\Omega}$:

$$
\frac{v_o}{v_i}=\frac{201\times 50\ \Omega\,(1+g_{m2}R_p)}{R_i}=\frac{201(9.367\ \mathrm{k\Omega})}{1.901\ \mathrm{M\Omega}}=0.990.
$$

### Step 4 — Output resistance (hand analysis)

Set $v_i=0$ (ideal input voltage source) and apply a test voltage $v_x$ at the output node $v_o$. Looking into $Q_1$'s emitter from node $e_1$, the resistance to ground is

$$
r_{e1}=\frac{r_{\pi1}}{\beta_0+1}=\frac{4.955\ \mathrm{k\Omega}}{201}=24.65\ \Omega\approx 24.7\ \Omega.
$$

Because $R_p=r_{\pi2}\parallel 1\ \mathrm{k\Omega}$ connects $e_1$ to $v_o$, the voltage divider between $R_p$ and $r_{e1}$ gives $v_x-v_{e1}=v_x\frac{R_p}{r_{e1}+R_p}$. The current drawn from $v_x$ into $R_1$ and $Q_2$'s emitter is $(v_x-v_{e1})\left(\frac{1}{R_p}+g_{m2}\right)=v_x\frac{1+g_{m2}R_p}{r_{e1}+R_p}$. Placing this resistance in parallel with the 50-Ω load yields the exact small-signal output resistance (neglecting $r_\mu$, $r_b$, and $r_o$):

$$
R_o=\frac{r_{\pi1}/(\beta_0+1)+R_p}{1+g_{m2}R_p}\Big\|\,50\ \Omega=\frac{24.65\ \Omega+68.29\ \Omega}{1+186.34}\Big\|\,50\ \Omega=0.496\ \Omega\parallel 50\ \Omega=0.491\ \Omega\approx 0.49\ \Omega.
$$

(If the 1-kΩ shunt path is neglected, $R_p\to r_{\pi2}$ and $1+g_{m2}R_p\to\beta_0+1=201$, giving the quick estimate $\frac{24.65+73.30}{201}\parallel 50\ \Omega=0.487\ \Omega\parallel 50\ \Omega=0.483\ \Omega\approx 0.48\ \Omega$, within $2\%$ of the exact value.)

### Step 5 — SPICE check

The deck computes the operating point (at default SPICE temperature $T=27\,^\circ\mathrm{C}$, where $V_T\approx 25.86\ \mathrm{mV}$) and uses `.tf` to obtain the low-frequency voltage gain, input resistance, and output resistance at once:

```spice
* grsim-03-10 Darlington emitter follower
VCC vcc 0 10
VI  vi  0 5
Q1  vcc vi e1 npn
Q2  vcc e1 vo npn
R1  e1 vo 1k
RL  vo 0 50
.model npn npn is=5e-15 bf=200 vaf=130 rb=200
.control
op
print v(vo) @q1[ic] @q2[ic]
tf v(vo) VI
print all
.endc
.end
```

It is run twice: once with the given model ($\text{RB}=200\ \Omega$, $\text{VAF}=130\ \mathrm{V}$), and once with `rb` and `vaf` removed ($\text{RB}=0$, $\text{VAF}=\infty$) to match the hand-analysis assumptions directly.

| Quantity | Hand | ngspice, $\text{RB}=0$, $\text{VAF}=\infty$ | ngspice, $\text{RB}=200\ \Omega$, $\text{VAF}=130\ \mathrm{V}$ |
|---|---|---|---|
| $V_O$ | 3.60 V | 3.54 V | 3.48 V |
| $I_{C1}$ | 1.05 mA | 1.13 mA | 1.17 mA |
| $I_{C2}$ | 70.9 mA | 69.7 mA | 68.3 mA |
| $R_i$ | 1.90 MΩ | 1.90 MΩ | 1.61 MΩ |
| $v_o/v_i$ | 0.990 | 0.990 | 0.971 |
| $R_o$ | 0.491 Ω | 0.486 Ω | 1.43 Ω |

### Step 6 — Explaining the differences

- **DC bias ($I_S$ and $\text{RB}$):** With $I_S=5\times 10^{-15}\ \mathrm{A}$ and $\text{RB}=0$, $\text{VAF}=\infty$ at $27\,^\circ\mathrm{C}$ ($V_T\approx 25.86\ \mathrm{mV}$), the exponential diode law $V_{BE}=V_T\ln(I_C/I_S)$ gives $V_{BE1}\approx 0.676\ \mathrm{V}$ and $V_{BE2}\approx 0.783\ \mathrm{V}$ rather than $0.7\ \mathrm{V}$ each. Hence $V_O$ drops from $3.60\ \mathrm{V}$ to $3.54\ \mathrm{V}$ (lowering $I_{C2}$ to $69.7\ \mathrm{mA}$), while the larger $V_{BE2}$ pushes $0.783\ \mathrm{mA}$ through the 1-kΩ resistor and raises $I_{C1}$ to $1.13\ \mathrm{mA}$. When $\text{RB}=200\ \Omega$ and $\text{VAF}=130\ \mathrm{V}$ are included, $Q_2$'s dc base current produces an extra drop $I_{B2}r_{b2}\approx 0.327\ \mathrm{mA}\times 200\ \Omega\approx 65.5\ \mathrm{mV}$ across its base resistance, raising $V_{E1}-V_O$ to $0.847\ \mathrm{V}$. This lowers $V_O$ further to $3.48\ \mathrm{V}$ ($I_{C2}=68.3\ \mathrm{mA}$) and increases the 1-kΩ current to $0.847\ \mathrm{mA}$, raising $I_{C1}$ to $1.17\ \mathrm{mA}$.
- **Ideal small-signal check ($\text{RB}=0$, $\text{VAF}=\infty$):** The simulated $R_i=1.90\ \mathrm{M\Omega}$, $v_o/v_i=0.990$, and $R_o=0.486\ \Omega$ agree with the hand analysis ($1.90\ \mathrm{M\Omega}$, $0.990$, $0.491\ \Omega$) to within $1\%$; the tiny decrease in $R_o$ comes from the slightly higher $I_{C1}$ and $V_T=25.86\ \mathrm{mV}$ at $27\,^\circ\mathrm{C}$.
- **Full model small-signal impact ($\text{RB}=200\ \Omega$, $\text{VAF}=130\ \mathrm{V}$):**
  - *Output resistance:* $r_{b2}=200\ \Omega$ sits directly in series with $r_{\pi2}\approx 79\ \Omega$ in $Q_2$'s base and dominates $R_o$. With $Q_1$'s emitter presenting $(r_{b1}+r_{\pi1})/(\beta_{1,\text{ac}}+1)\approx 23.0\ \Omega$ and Early-boosted $\beta_{2,\text{ac}}\approx 209$, $(23.0+200+79)\ \Omega/210\parallel 50\ \Omega\approx 1.40\ \Omega$, and accounting for the 1-kΩ shunt gives the simulated $R_o=1.43\ \Omega$ (nearly $3\times$ the $\text{RB}=0$ value).
  - *Input resistance and gain:* Adding $r_{b2}=200\ \Omega$ raises $Q_2$'s base-branch resistance from $r_{\pi2}\approx 73\ \Omega$ to $r_{b2}+r_{\pi2}\approx 279\ \Omega$, so the 1-kΩ resistor shunts about $22\%$ of $Q_1$'s emitter current around $Q_2$'s base (versus $\sim 7\%$ at $\text{RB}=0$) and increases the effective drop between $e_1$ and $v_o$. Together with finite Early-effect output resistances ($r_{o1}\approx 115\ \mathrm{k\Omega}$ shunting $Z_1$, and $r_{o2}\approx 2.0\ \mathrm{k\Omega}$ shunting $50\ \Omega$), this lowers $R_i$ from $1.90\ \mathrm{M\Omega}$ to $1.61\ \mathrm{M\Omega}$ and $v_o/v_i$ from $0.990$ to $0.971$.
