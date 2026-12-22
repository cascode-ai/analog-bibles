# Detailed solution - grsim-08-21

The regulator is a series-shunt feedback loop: the divider $R_A$–$R_B$ samples $V_o$, the differential pair $Q_{11}$–$Q_{12}$ compares the sampled voltage with the reference $V_R$, the high-impedance node at $Q_{12}$'s collector drives the Darlington follower $Q_{14}$–$Q_{15}$, and the follower drives the load. First find the bias currents and $V_R$. Then compute the open-loop gain, the feedback factor and the loop gain $T$, and from them the closed-loop output resistance, which gives the load-regulation step. Finally, ngspice gives the loop gain, the output resistance, and the load and line regulation. The external divider values are not given; they are chosen here as $R_A=3.2\ \mathrm{k\Omega}$ and $R_B=6.8\ \mathrm{k\Omega}$ (1 mA of divider current), with $R_C=R_A\parallel R_B=2.176\ \mathrm{k\Omega}\approx 2.18\ \mathrm{k\Omega}$.

### Step 1 — Reference section

The 1-mA current source $I_1$ sinks the sum of the current in $D_1$ and the current in $R_2$. Since the $Q_2$ branch supplies about $0.34\ \mathrm{mA}$, $D_1$ conducts $I_{D1}=I_1-I_{R2}\approx 0.66\ \mathrm{mA}$ in reverse breakdown, holding the bottom of $R_2$ at $6.2\ \mathrm{V}$ below $V^+$. Neglecting base currents, the diode-connected $Q_2$ conducts

$$
I_{C2}=\frac{6.2\ \mathrm{V}-|V_{BE2}|}{R_1+R_2}\approx\frac{6.2-0.69}{16\ \mathrm{k\Omega}}=0.344\ \mathrm{mA}.
$$

(Including the base currents of $Q_2$, $Q_3$, $Q_7$, and $Q_8$ through $R_2$ reduces $I_{C2}$ slightly to about $0.338\ \mathrm{mA}$.)

$Q_2$'s base line also drives $Q_3$, $Q_7$ and $Q_8$. With 25 kΩ of emitter resistance, $Q_3$ conducts only a small current, set by $I_{C3}R_3=I_{C2}R_1+V_T\ln(I_{C2}/I_{C3})$, which gives $I_{C3}\approx 10.5\ \mu\mathrm{A}$ (or $10.4\ \mu\mathrm{A}$ using $I_{C2}=0.338\ \mathrm{mA}$). This current flows into $Q_6$, whose base-emitter voltage appears across $R_8$ (the drop across $R_7$, $I_{B6}R_7\approx 3\ \mathrm{mV}$, is negligible). $D_2$ sits on top of it, carrying $I_{D2}\approx V_{BE6}/R_8 \approx 0.12\ \mathrm{mA}$, and $Q_4$–$Q_5$ buffer the node, so

$$
V_{BE6}=V_T\ln\frac{10.5\ \mu\mathrm{A}}{10^{-15}\ \mathrm{A}}=0.60\ \mathrm{V},\qquad V_R=6.2\ \mathrm{V}+V_{BE6}=6.80\ \mathrm{V}.
$$

The divider must therefore satisfy $R_B/(R_A+R_B)=6.80/10=0.68$, which the chosen values do.

### Step 2 — Error amplifier and output bias

- **$Q_7$, $Q_8$** have 1-kΩ emitter resistors, twice $R_1$, so with equal $|V_{BE}|$ each carries $I_{C2}/2=0.172\ \mathrm{mA}$. (Including the $V_T\ln(I_{C2}/I_{C7})$ correction raises this to about $0.185$–$0.187\ \mathrm{mA}$.)
- **$Q_{10}$** takes $Q_7$'s current; $Q_9$ supplies the bases. **$Q_{13}$** has twice the emitter area (double-emitter symbol) and half the emitter resistance ($150\ \Omega$ versus $300\ \Omega$), so it carries $2I_{C10}=0.344\ \mathrm{mA}$, split equally between $Q_{11}$ and $Q_{12}$: $0.172\ \mathrm{mA}$ each, matching $Q_8$'s load current.
- **Output.** $Q_{15}$ supplies the 10-mA load and the 1-mA divider: $I_{C15}\approx 11\ \mathrm{mA}$, giving $V_{BE15}=V_T\ln(11\ \mathrm{mA}/10^{-15}\ \mathrm{A})\approx 0.78\ \mathrm{V}$. $Q_{14}$ supplies $Q_{15}$'s base current ($0.11\ \mathrm{mA}$) and about $0.78\ \mathrm{V}/15\ \mathrm{k\Omega}=0.052\ \mathrm{mA}$ in $R_{12}$, so $I_{E14}\approx 0.162\ \mathrm{mA}$ and $I_{C14}\approx 0.16\ \mathrm{mA}$.

Small-signal values ($g_m=I_C/V_T$, $r_\pi=\beta/g_m$, $r_o=V_A/I_C$):

| Device | $I_C$ | $g_m$ | $r_\pi$ | $r_o$ |
|---|---|---|---|---|
| $Q_8$, $Q_{11}$, $Q_{12}$ | 0.172 mA | 6.62 mS | 15.1 kΩ | 581 kΩ |
| $Q_{14}$ | 0.16 mA | 6.15 mS | 16.3 kΩ | — |
| $Q_{15}$ | 11 mA | 0.423 S | 236 Ω | — |

### Step 3 — Open-loop gain

Treat $V_R$ as ac ground, and drive $Q_{12}$'s base with $v_{b12}$ (with the output loaded by $R_{L,\text{eff}}=R_L\parallel(R_A+R_B)=1\ \mathrm{k\Omega}\parallel 10\ \mathrm{k\Omega}=909\ \Omega$).

- **Differential pair.** $Q_{11}$'s base sees $R_C=2.176\ \mathrm{k\Omega}$, so its emitter presents $R_{e11}=(R_C+r_{\pi 11})/(\beta+1)=171\ \Omega$ to $Q_{12}$'s emitter (treating the tail current source $Q_{13}$ as ideal). Then
$$
i_{c12}=\frac{\beta\,v_{b12}}{r_{\pi 12}+(\beta+1)R_{e11}}=(3.09\ \mathrm{mS})\,v_{b12},\qquad R_{\text{in}12}=r_{\pi 12}+(\beta+1)R_{e11}=32.4\ \mathrm{k\Omega}.
$$
- **High-impedance node.** Three resistances load $Q_{12}$'s collector:
  1. $Q_{12}$'s output resistance with emitter degeneration $R_{e11}$ is $R_{o12}=r_{o12}[1+g_{m12}R_{e11}/(1+R_{e11}/r_{\pi 12})]=1.23\ \mathrm{M\Omega}$.
  2. $Q_8$'s output resistance with $R_5=1\ \mathrm{k\Omega}$ and base-line resistance $R_{b2}\approx (1/g_{m2}+R_1)\parallel R_2 = 0.56\ \mathrm{k\Omega}$ is $R_{o8}=r_{o8}[1+g_{m8}R_5/(1+(R_5+R_{b2})/r_{\pi 8})]=4.07\ \mathrm{M\Omega}$.
  3. The Darlington input resistance with $R_{L,\text{eff}}=909\ \Omega$ (neglecting $R_{12}=15\ \mathrm{k\Omega}\gg r_{\pi 15}=236\ \Omega$, which shifts $R_{\text{in}14}$ by only $1.5\%$) is $R_{\text{in}14}=r_{\pi 14}+(\beta+1)[r_{\pi 15}+(\beta+1)R_{L,\text{eff}}]=9.31\ \mathrm{M\Omega}$.

  Their parallel combination is $R_S=1.23\ \mathrm{M\Omega}\parallel 4.07\ \mathrm{M\Omega}\parallel 9.31\ \mathrm{M\Omega}=0.859\ \mathrm{M\Omega}$.
- **Follower.** The Darlington voltage gain is $A_{v,\text{darl}}=(\beta+1)^2 R_{L,\text{eff}}/R_{\text{in}14}=0.996$.

Using unrounded intermediate values:

$$
a=\frac{v_o}{v_{b12}}=(3.086\ \mathrm{mS})(0.859\ \mathrm{M\Omega})(0.996)=2640 .
$$

### Step 4 — Loop gain

The divider's Thevenin equivalent is $0.68\,v_o$ behind $R_A\parallel R_B=2.176\ \mathrm{k\Omega}$, which is loaded by $R_{\text{in}12}=32.4\ \mathrm{k\Omega}$:

$$
f=0.68\cdot\frac{32.4\ \mathrm{k\Omega}}{32.4\ \mathrm{k\Omega}+2.18\ \mathrm{k\Omega}}=0.637,\qquad T=af=(2638)(0.6372)=1681\approx 1680 .
$$

Without $R_C$, divider loading, and $R_{b2}$ ($f=0.68$, pair transconductance $g_{m12}/2$), the same circuit gives $T\approx 1840$ with Darlington loading (or $\approx 2020$–$2070$ without it). The loop gain thus depends on the external resistors: with a divider ten times larger ($R_A=32\ \mathrm{k\Omega}$, $R_B=68\ \mathrm{k\Omega}$, $R_C=21.8\ \mathrm{k\Omega}$), degeneration and divider loading reduce $T$ to about $790$.

### Step 5 — Output resistance and the 500-Ω load

Without feedback, the Darlington follower driven from $R_{So}=R_{o12}\parallel R_{o8}=1.23\ \mathrm{M\Omega}\parallel 4.07\ \mathrm{M\Omega}=0.946\ \mathrm{M\Omega}$ has intrinsic open-loop output resistance ($R_{12}=15\ \mathrm{k\Omega}\gg r_{\pi 15}=236\ \Omega$ has negligible effect, about $1.5\%$):

$$
r_{oa}=\frac{1}{\beta+1}\left[\frac{R_{So}+r_{\pi 14}}{\beta+1}+r_{\pi 15}\right]=\frac{1}{101}\left[\frac{946\ \mathrm{k\Omega}+16.3\ \mathrm{k\Omega}}{101}+236\ \Omega\right]=96.7\ \Omega.
$$

Because $T=1681$ was evaluated with $R_{L,\text{eff}}=R_L\parallel(R_A+R_B)=909\ \Omega$ connected at the output, Blackman's theorem requires pairing $T$ with the loaded open-loop resistance $r_{oa}\parallel R_{L,\text{eff}}=96.7\ \Omega\parallel 909\ \Omega=87.4\ \Omega$:

$$
R_o=\frac{r_{oa}\parallel R_{L,\text{eff}}}{1+T}=\frac{87.4\ \Omega}{1682}=0.052\ \Omega .
$$

*(Consistency check: removing $R_L$ for ac leaves $R_{L,\text{eff}}=R_A+R_B=10\ \mathrm{k\Omega}$, which raises $R_{\text{in}14}$ to $\approx 102\ \mathrm{M\Omega}$ and raises the unloaded loop gain to $T_{\text{no }R_L}\approx 1842$; then $R_o=[r_{oa}\parallel(R_A+R_B)]/(1+T_{\text{no }R_L})=95.7\ \Omega/1843=0.052\ \Omega$, identical to $0.052\ \Omega\parallel 1\ \mathrm{k\Omega}$.)*

Replacing the 1-kΩ load by 500 Ω raises the load current from 10 mA to 20 mA, so

$$
\Delta V_o=-R_o\,\Delta I_L=-(0.052\ \Omega)(10\ \mathrm{mA})=-0.52\ \mathrm{mV},\qquad V_o\approx 9.9995\ \mathrm{V},
$$

corresponding to a load regulation of $-0.0052\%$ for this 10-mA step (or $-0.052\ \mathrm{mV/mA}$).

### Step 6 — Line regulation estimate

Changing $V^+$ shifts the collector-emitter voltages of several devices, and the Early effect converts these shifts into input-referred offsets:

1. **$Q_{11}$ (dominant).** $Q_{11}$'s collector is tied to $V^+$ ($V_{CE11}\approx 8.9\ \mathrm{V}$). Because the loop holds $I_{C11}$ nearly fixed, $V_{BE11}$ must fall by $V_T/(V_A+V_{CE11})\approx 0.24\ \mathrm{mV/V}$ (or $V_T/V_A=0.26\ \mathrm{mV/V}$ neglecting $V_{CE11}$). This raises the tail node, so $Q_{12}$'s base and $V_o$ must rise by
$$
\left.\frac{\Delta V_o}{\Delta V^+}\right|_{Q_{11},V_{BE}}\approx\frac{0.24\text{--}0.26\ \mathrm{mV/V}}{0.68}=0.35\text{--}0.38\ \mathrm{mV/V}.
$$
In addition, $I_{B11}=I_{C11}/[\beta(1+V_{CE11}/V_A)]$ decreases slightly as $V^+$ rises, reducing the drop across $R_C=2.18\ \mathrm{k\Omega}$ by about $0.035\ \mathrm{mV/V}$, which adds $\approx 0.05\ \mathrm{mV/V}$ at $V_o$ (for a combined $Q_{11}$ contribution of $\approx 0.40\ \mathrm{mV/V}$).
2. **Reference ($Q_3$).** $Q_3$'s degenerated output resistance is $R_{o3}\approx 97\ \mathrm{M\Omega}$, so its $10.4\ \mu\mathrm{A}$ current rises by about $0.1\%/\mathrm{V}$. Thus $V_{BE6}$ and $V_R$ rise by $\approx 0.026\ \mathrm{mV/V}$, contributing $\approx 0.04\ \mathrm{mV/V}$ at $V_o$.
3. **Active load and tail ($Q_8$, $Q_7$).** Increasing $V^+$ raises both $I_{C8}$ and $I_{C7}$ (hence $I_{C13}/2$) via Early effect; by mirror symmetry these two shifts nearly cancel, leaving only a small net $+0.02\ \mathrm{mV/V}$ residual because $V_{EC8}\approx 3.4\ \mathrm{V} < V_{EC7}\approx 13.4\ \mathrm{V}$.

Summing the main terms gives a hand estimate of about $0.42\ \mathrm{mV/V}$ (from $Q_{11}$'s $V_{BE}$ and $Q_3$ alone) to $0.47\ \mathrm{mV/V}$ (including $I_{B11}R_C$ and the $Q_8$–$Q_7$ residual), i.e., $0.004$–$0.005\%$ of $V_o$ per volt.

### Step 7 — SPICE simulation

The netlist uses the given transistor parameters ($I_S=10^{-15}\ \mathrm{A}$, $\beta=100$, $V_A=100\ \mathrm{V}$, $r_b=0$, $V_T=26\ \mathrm{mV}$ via `temp=28.57`), $Q_{13}$ with `area=2`, Zener diodes with $BV=6.2\ \mathrm{V}$ at their operating currents ($I_{D1}\approx 0.66\ \mathrm{mA}$, $I_{D2}\approx 0.12\ \mathrm{mA}$), and tight convergence tolerances so microvolt DC shifts are resolved cleanly.

```spice
* grsim-08-21 723 regulator
.options temp=28.57 tnom=28.57 reltol=1e-7 vntol=1e-9 abstol=1e-15
.param RA=3.2k RB=6.8k RC=2.176k
.model qn npn is=1e-15 bf=100 vaf=100
.model qp pnp is=1e-15 bf=100 vaf=100
.model dz1 d is=1e-14 bv=6.2 ibv=0.66m
.model dz2 d is=1e-14 bv=6.2 ibv=0.12m
VP vp 0 15
D1 n1 vp dz1
I1 n1 0 1m
R1 vp e2 500
Q2 b2 b2 e2 qp
R2 b2 n1 15.5k
R3 vp e3 25k
Q3 a b2 e3 qp
Q4 vp a e4 qn
Q5 vp e4 e5 qn
R6 e5 vr 100
D2 an vr dz2
R8 an 0 5k
R7 an b6 30k
Q6 a b6 0 qn
C1 a b6 5p
R4 vp e7 1k
Q7 p b2 e7 qp
Q9 vp p q qn
R10 q 0 20k
Q10 p q e10 qn
R9 e10 0 300
Q13 tail q e13 qn area=2
R11 e13 0 150
RC vr b11 {RC}
Q11 vp b11 tail qn
Q12 z fb tail qn
R5 vp e8 1k
Q8 z b2 e8 qp
C2 z fb 100p
Q14 vp z e14 qn
R12 e14 vo 15k
Q15 vp e14 vo qn
RA vo fb {RA}
RB fb 0 {RB}
RL vo 0 1k
.op
.dc VP 14 16 0.5
.print dc v(vo) v(vr)
.end
```

The output resistance is found by injecting a 1-A ac current into $V_o$ at 1 mHz (well below the dominant pole set by $C_2$). The loop gain uses Middlebrook's double-injection method at the break between the divider tap and $Q_{12}$'s base: $T_v=-v_{fb,\text{ret}}/v_{b12}$, $T_i=i_{\text{ret}}/i_{\text{fwd}}$, and $T=(T_vT_i-1)/(T_v+T_i+2)$.

The operating point gives $V_R=6.8008\ \mathrm{V}$, $V_o=10.00053\ \mathrm{V}$, $I_{C2}=0.338\ \mathrm{mA}$, $I_{C6}=10.4\ \mu\mathrm{A}$, $I_{C7}=0.187\ \mathrm{mA}$, $I_{C8}=0.185\ \mathrm{mA}$, $I_{C11}=0.192\ \mathrm{mA}$, $I_{C12}=0.183\ \mathrm{mA}$, $I_{C14}=0.155\ \mathrm{mA}$, and $I_{C15}=10.85\ \mathrm{mA}$.

| Quantity | Hand | ngspice |
|---|---|---|
| Loop gain $T$ ($R_L=1\ \mathrm{k\Omega}$) | 1680 | 1677 ($T_v=1885$, $T_i=15197$) |
| Output resistance $R_o$ ($R_L=1\ \mathrm{k\Omega}$) | 0.052 Ω | 0.045 Ω ($0.0453\ \Omega$) |
| $V_o$, 1-kΩ load | 10 V | 10.00053 V |
| $V_o$, 500-Ω load | 9.9995 V (−0.52 mV) | 10.00009 V (−0.45 mV) |
| Load regulation (1 kΩ → 500 Ω, $\Delta I_L=10\ \mathrm{mA}$) | −0.0052% (−0.052 mV/mA) | −0.0045% (−0.045 mV/mA) |
| Line regulation ($V^+=14\ \mathrm{V}\to 16\ \mathrm{V}$) | 0.42–0.47 mV/V (0.0042–0.0047%/V) | 0.47 mV/V (0.0047%/V), $V_o$: 10.00006 V → 10.00100 V |

The loop gain agrees to better than 1%. The simulated output resistance ($0.0453\ \Omega$) is about 13% lower than the hand value ($0.052\ \Omega$) due to three small effects omitted from the hand model: higher actual bias currents in the differential pair and active load ($0.183$–$0.192\ \mathrm{mA}$ vs $0.172\ \mathrm{mA}$), $R_A\parallel R_B$ at $Q_{12}$'s base slightly lowering $R_{o12}$, and the Early effect raising the effective $\beta$ of $Q_{14}$ and $Q_{15}$ to about $104$. Both load regulation ($-0.0045\%$ for the 10-mA step) and line regulation ($0.0047\%/\mathrm{V}$) closely confirm the analytical estimates.
