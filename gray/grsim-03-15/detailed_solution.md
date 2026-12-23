# Detailed solution - grsim-03-15

Apply a test voltage $v_x$ at the drain of $M_2$ with $v_i=0$ and follow the test current $i_x$ through $M_2$ into $r_{o1}$. The feedback amplifier $M_3$ senses the source of $M_2$ and drives its gate in the opposite direction, multiplying the usual cascode boost by $(1+g_{m3}r_{o3})$. Compute $g_m$ and $r_o$ from the process data, evaluate $R_o$, and check it with an ngspice `.tf` analysis.

### Step 1 — Small-signal parameters

The effective channel length and channel-length-modulation parameter are

$$
L_{\mathrm{eff}}=0.4-2(0.09)-0.1=0.12\ \mu\mathrm m,\qquad
\lambda=\frac{dX_d/dV_{DS}}{L_{\mathrm{eff}}}=\frac{0.02\ \mu\mathrm m/\mathrm V}{0.12\ \mu\mathrm m}=\frac{1}{6}\approx0.167\ \mathrm{V^{-1}}.
$$

All three transistors operate in the active region at $I_D=100\ \mu\mathrm{A}$ with $W/L_{\mathrm{eff}}=10/0.12=83.33$:

$$
r_o=\frac{1}{\lambda I_D}=\frac{1}{(1/6\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}=60.0\ \mathrm{k\Omega},\qquad
g_m=\sqrt{2k'_n\frac{W}{L_{\mathrm{eff}}}I_D}=\sqrt{2(194\ \mu\mathrm{A/V^2})(83.33)(100\ \mu\mathrm A)}=1.798\ \mathrm{mA/V}\approx1.80\ \mathrm{mA/V},
$$

so $g_mr_o=107.9\approx108$ and $1+g_mr_o=108.9\approx109$ (using the rounded $\lambda=0.167\ \mathrm{V^{-1}}$ directly gives $r_o=59.9\ \mathrm{k\Omega}$ and $g_mr_o=107.7$).

### Step 2 — Output resistance with the active feedback

With $v_i=0$ and the body effect neglected ($g_{mb}=0$), $M_1$ reduces to $r_{o1}$, so the source of $M_2$ moves by $v_{s2}=i_xr_{o1}$. $M_3$ is a common-source amplifier whose input is $v_{s2}$ and whose load is the ideal current source $I$ (open-circuit to small signals), so the gate of $M_2$ moves by $v_{g2}=-g_{m3}r_{o3}v_{s2}$:

$$
v_{gs2}=v_{g2}-v_{s2}=-(1+g_{m3}r_{o3})\,i_xr_{o1}.
$$

Writing KCL at the drain of $M_2$ (excluding $R$):

$$
i_x=g_{m2}v_{gs2}+\frac{v_x-v_{s2}}{r_{o2}}
\;\Rightarrow\;
v_x=i_x\left[r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}(1+g_{m3}r_{o3})\right],
$$

$$
R_o=r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}(1+g_{m3}r_{o3})
=0.12\ \mathrm{M\Omega}+(1.798\ \mathrm{mA/V})(60.0\ \mathrm{k\Omega})^2(108.9)=7.05\times10^{8}\ \Omega\approx0.705\ \mathrm{G\Omega}.
$$

(Substituting the rounded $\lambda=0.167\ \mathrm{V^{-1}}$ gives $7.01\times10^{8}\ \Omega$.) A plain cascode ($M_2$'s gate at a fixed bias) would give $r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}=6.59\ \mathrm{M\Omega}\approx6.6\ \mathrm{M\Omega}$. The active feedback multiplies the cascode term by $1+g_{m3}r_{o3}\approx109$ (raising the total $R_o$ by a factor of $\approx107$), to about $0.705$ GΩ.

### Step 3 — SPICE setup

The resistor $R$ is replaced by an ideal dc source $V_{OUT}=2$ V at the output, so that `.tf` reports the small-signal resistance it sees, which is $R_o$. The input $V_I$ was found from a fine dc sweep so that $V_{OUT}$ supplies 100 μA; $M_3$ is biased by the ideal 100-μA source. Because the level-1 `.model` leaves `gamma` at its default value of zero, $M_2$ has no body effect ($g_{mb2}=0$) even with its bulk tied to node `0`.

```spice
* grsim-03-15 active cascode output resistance
VDD  vdd 0 3
I1   vdd g2 100u
VOUT out 0 2
VI   vi  0 0.705243
M1 x   vi 0 0 nch W=10u L=0.12u
M2 out g2 x 0 nch W=10u L=0.12u
M3 g2  x  0 0 nch W=10u L=0.12u
.model nch nmos level=1 kp=194u vto=0.6 lambda=0.167
.control
op
print v(x) v(g2) @m1[id] @m2[id] @m3[id]
print @m1[gds] @m2[gds] @m3[gds] @m2[gm] @m3[gm]
tf v(x) VOUT
print all
.endc
.end
```

### Step 4 — SPICE results and comparison

At the operating point $V_X=0.700$ V and $V_{G2}=1.401$ V, all three devices carry $100.0\ \mu\mathrm{A}$ in the active region: $V_{DS1}=0.700\ \mathrm{V}>V_{ov1}=0.105\ \mathrm{V}$, $V_{DS2}=1.300\ \mathrm{V}>V_{ov2}=0.101\ \mathrm{V}$, and $V_{DS3}=1.401\ \mathrm{V}>V_{ov3}=0.100\ \mathrm{V}$. The input resistance seen by $V_{OUT}$ is

$$
R_{o,\mathrm{SPICE}}=1.43\times10^{9}\ \Omega .
$$

| Quantity | Hand | ngspice |
|---|---|---|
| $r_{o1}$, $r_{o2}$, $r_{o3}$ | 60.0 kΩ each | 66.9, 72.9, 73.9 kΩ |
| $g_{m2}$, $g_{m3}$ | 1.80 mA/V | 1.98, 2.00 mA/V |
| $1+g_{m3}r_{o3}$ | 109 | 149 |
| $R_o$ | 0.705 GΩ ($705$ MΩ) | 1.43 GΩ |

The level-1 saturation equation is $I_D=\tfrac{1}{2}k'(W/L)V_{ov}^2(1+\lambda V_{DS})$. At fixed $I_D=100\ \mu\mathrm{A}$:

- $r_o=(1+\lambda V_{DS})/(\lambda I_D)$ exceeds $1/(\lambda I_D)$ by $(1+\lambda V_{DS})$, which is $12\%$–$23\%$ at $V_{DS}=0.70$, $1.30$, and $1.40\ \mathrm{V}$ (a product of $1.68\times$ for $r_{o1}r_{o2}r_{o3}$);
- $g_m=\sqrt{2k'(W/L)I_D(1+\lambda V_{DS})}$ exceeds $\sqrt{2k'(W/L)I_D}$ by $\sqrt{1+\lambda V_{DS}}$, which is $10\%$–$11\%$ for $M_2$ and $M_3$ (a product of $1.23\times$ for $g_{m2}g_{m3}$).

Since $R_o\approx g_{m2}g_{m3}r_{o1}r_{o2}r_{o3}\propto(1+\lambda V_{DS1})(1+\lambda V_{DS2})^{3/2}(1+\lambda V_{DS3})^{3/2}$, these factors combine to $1.68\times1.23=2.06\times$, doubling the output resistance relative to the hand value ($701\ \mathrm{M\Omega}$ at $\lambda=0.167\ \mathrm{V^{-1}}$). Substituting SPICE's own unrounded $g_m$ and $r_o$ into the Step 2 formula gives $1.437\times10^{9}\ \Omega$; in parallel with ngspice's default drain-bulk conductance `gmin` $=10^{-12}\ \mathrm{S}$ ($1\ \mathrm{T\Omega}$) at the output node, this becomes $1.435\times10^{9}\ \Omega\approx1.43\times10^{9}\ \Omega$, matching `.tf` to full precision. (Across other valid active-region output biases $V_{OUT}=0.9$–$3.3\ \mathrm{V}$, $V_{DS1}\approx0.70\ \mathrm{V}$ and $V_{DS3}\approx1.40\ \mathrm{V}$ remain fixed by the topology and level-1 gives $R_o\approx1.1$–$1.8\ \mathrm{G\Omega}$.) Both the hand estimate and the simulation confirm an output resistance of order 1 GΩ, more than 100 times that of a plain cascode.
