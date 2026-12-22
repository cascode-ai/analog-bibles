# Detailed solution - G237

Use the differential-mode half circuit: input $v_i/2$ through the 10-kΩ resistor $R_S$, follower $M_1$, common-source device $M_2$ with its source at ac ground, and drain resistor $R_D=5\ \mathrm{k\Omega}$; its gain $(v_o/2)/(v_i/2)=-g_{m2}R_D=-9.68$ equals that of the full circuit. Find the bias-dependent capacitances, then the open-circuit resistance of each capacitor.

### Step 1 — Bias and small-signal parameters

With $\beta=k_n'(W/L_{\text{eff}})=(60\ \mu\mathrm{A/V^2})(100/1.6)=3.75$ mA/V², the square law gives $V_{ov}=\sqrt{2I_D/\beta}$ and $g_m=\sqrt{2\beta I_D}$:

| Device | $I_D$ | $V_{ov}$ (V) | Source (V) | $g_m$ (mA/V) |
|---|---|---|---|---|
| $M_1$ | 10 µA | 0.073 | −1.073 | 0.274 ($1/g_{m1}=3.65\ \mathrm{k\Omega}$) |
| $M_2$ | 0.5 mA | 0.516 | −2.59 | 1.936 |

The drain of $M_2$ is at $6-(0.5\ \mathrm{mA})(5\ \mathrm{k\Omega})=3.5$ V; since $V_{DS1}=7.07\ \mathrm{V} > V_{ov1}=0.073\ \mathrm{V}$ and $V_{DS2}=6.09\ \mathrm{V} > V_{ov2}=0.516\ \mathrm{V}$, both devices are in saturation.

### Step 2 — Capacitances

$$
C_{gs}=\tfrac23 W L_{\text{eff}} C_{ox} + C_{ol} W = \tfrac23(100\ \mu\mathrm{m})(1.6\ \mu\mathrm{m})(0.7\ \mathrm{fF/\mu m^2})+(0.15\ \mathrm{fF/\mu m})(100\ \mu\mathrm{m})=74.7+15=89.7\ \mathrm{fF},\qquad C_{gd}=C_{ol}W=15\ \mathrm{fF}.
$$

The zero-bias junction capacitance is $C_{sb0}=C_{db0}=A_D C_{j0}+P_D C_{jsw0}=(500\ \mu\mathrm{m^2})(0.4\ \mathrm{fF/\mu m^2})+(100\ \mu\mathrm{m})(0.4\ \mathrm{fF/\mu m})=240$ fF. Only two junctions matter in the half circuit: the source of $M_1$, reverse-biased by $V_{SB1}=-1.073-(-6)=4.93$ V, and the drain of $M_2$, with $V_{DB2}=3.5-(-6)=9.5$ V:

$$
C_{sb1}=\frac{240\ \mathrm{fF}}{\sqrt{1+4.93/0.6}}=79.1\ \mathrm{fF},\qquad
C_{db2}=\frac{240\ \mathrm{fF}}{\sqrt{1+9.5/0.6}}=58.5\ \mathrm{fF}.
$$

$C_{db1}$ (drain at +6 V) and $C_{sb2}$ (source at the ac-grounded common node) have both terminals at ac ground and drop out.

### Step 3 — Open-circuit resistances

Set $v_i=0$ and open-circuit all capacitors, then apply a test current $i_x$ across each capacitor in turn (with $\lambda=0$, $\gamma=0$, and zero small-signal current into the ideal 10-µA source and the gate of $M_2$). Let $s_1$ denote the intermediate node ($M_1$'s source / $M_2$'s gate).

- $C_{gs1}$ (gate to source of the unloaded follower): inject $i_x$ into $M_1$'s gate and extract $i_x$ from node $s_1$. Although $i_x$ flows through $R_S$ and raises the gate to $v_{g1}=i_x R_S$, KCL at the unloaded source $s_1$ forces the channel to supply all of $i_x$, so $g_{m1}v_{gs1}=i_x$ (the source floats up to $v_{s1}=v_{g1}-i_x/g_{m1}$). Thus $R_{gs1,0}=v_{gs1}/i_x=1/g_{m1}=3.65\ \mathrm{k\Omega}$, independent of $R_S$.
- $C_{gd1}$ (gate of $M_1$ to ac ground): the gate of $M_1$ draws no current, so $i_x$ flows entirely through $R_S$, giving $R_{gd1,0}=R_S=10\ \mathrm{k\Omega}$.
- $C_{sb1}+C_{gs2}$ (node $s_1$ to ac ground): no test current enters $M_1$'s gate, so $v_{g1}=0$ through $R_S$ and $v_{gs1}=-v_{s1}$. KCL at $s_1$ gives $g_{m1}v_{s1}=i_x$, hence $R_{s1,0}=1/g_{m1}=3.65\ \mathrm{k\Omega}$ (not the 10-kΩ gate resistor).
- $C_{gd2}$ (node $s_1$ to the drain of $M_2$): again $v_{g1}=0$, so $1/g_{m1}$ is the source resistance driving $M_2$'s gate while $R_D$ loads its drain,

$$
R_{gd2,0}=\frac1{g_{m1}}+R_D+g_{m2}R_D\frac1{g_{m1}}=3.65\ \mathrm{k\Omega}+5\ \mathrm{k\Omega}+(1.936\ \mathrm{mA/V})(5\ \mathrm{k\Omega})(3.65\ \mathrm{k\Omega})=44.0\ \mathrm{k\Omega}.
$$

- $C_{db2}$ (output to ac ground): $v_{g1}=v_{s1}=0$, so $R_{db2,0}=R_D=5\ \mathrm{k\Omega}$.

### Step 4 — Sum and −3-dB frequency

| Capacitor | $C$ (fF) | $R_{j0}$ (kΩ) | $R_{j0}C_j$ (ns) |
|---|---|---|---|
| $C_{gs1}$ | 89.7 | 3.65 | 0.33 |
| $C_{gd1}$ | 15 | 10 | 0.15 |
| $C_{sb1}+C_{gs2}$ | 168.7 | 3.65 | 0.62 |
| $C_{gd2}$ | 15 | 44.0 | 0.66 |
| $C_{db2}$ | 58.5 | 5 | 0.29 |
| Sum $T_0$ | | | 2.05 (unrounded 2.046) |

$$
f_{-3\mathrm{dB}}\approx\frac1{2\pi T_0}=\frac1{2\pi(2.046\ \mathrm{ns})}=77.8\ \mathrm{MHz}.
$$

No single term dominates; the follower's low output resistance keeps the Miller term of $C_{gd2}$ small. Because the time constants are comparable, and the follower with capacitive load gives complex poles, the zero-value estimate is pessimistic: an exact analysis of the half circuit gives about 123 MHz.
