# Detailed solution - grsim-11-09

Find the dc operating point first and verify the operating regions of both transistors, then refer every noise source to the gate of $M_1$. Sources at the source node of $M_1$ are referred directly through $1/g_{m,M1}$. The $Q_1$ stage is treated as a degenerated common-emitter stage driven by the Thevenin equivalent of the source follower: its noise is first referred to the base of $Q_1$ and then divided by the follower's open-circuit gain. SPICE `.noise` simulations then verify the low-frequency calculation and determine the doubling frequency and corresponding input noise current once the capacitances are added.

### Step 1 — DC operating point

With $I_{C1}=1\ \mathrm{mA}$ and $\beta=100$, the base and emitter currents of $Q_1$ are $I_{B1}=10\ \mu\mathrm{A}$ and $I_{E1}=1.01\ \mathrm{mA}$. The collector voltage is $V_{C1}=5\ \mathrm{V}-I_{C1}R_3=3.0\ \mathrm{V}$. From the exponential collector-current law,

$$
V_{BE1}=\frac{kT}{q}\ln\frac{I_{C1}}{I_S}=(26\ \mathrm{mV})\ln\frac{10^{-3}}{10^{-16}}=0.778\ \mathrm{V},\qquad
V_{B1}=V_{BE1}+I_{E1}R_2=0.778+0.101=0.879\ \mathrm{V}
$$

(neglecting the $I_{B1}r_b = 1\ \mathrm{mV}$ drop across $r_b$). Since $V_{C1}=3.0\ \mathrm{V} > V_{B1}=0.879\ \mathrm{V}$ ($V_{CE1}=2.90\ \mathrm{V}$), $Q_1$ is in the forward-active region.

$M_1$ supplies $R_1$ and the base current of $Q_1$: $I_{D1}=V_{B1}/R_1+I_{B1}=2.931+0.010=2.94\ \mathrm{mA}$. Assuming saturation,

$$
g_{m,M1}=\sqrt{2\mu_nC_{ox}(W/L)I_{D1}}=\sqrt{2(60\ \mu\mathrm{A/V^2})(100)(2.94\ \mathrm{mA})}=5.94\ \mathrm{mS},
\qquad V_{ov1}=\frac{2I_{D1}}{g_{m,M1}}=0.99\ \mathrm{V},
$$

and $V_i=V_{B1}+V_t+V_{ov1}\approx0.879+0.7+0.99=2.57\ \mathrm{V}$. Because $V_{DS1}=5-0.879=4.12\ \mathrm{V}>V_{ov1}=0.99\ \mathrm{V}$, $M_1$ is indeed in saturation. For $Q_1$: $g_{m,Q1}=I_{C1}/(kT/q)=38.5\ \mathrm{mS}$ ($1/g_{m,Q1}=26.0\ \Omega$) and $r_\pi=\beta/g_{m,Q1}=2.60\ \mathrm{k\Omega}$.

### Step 2 — Noise of $M_1$ and $R_1$

Both are current sources into the source node of $M_1$. With $\lambda=\gamma=0$ and no gate capacitance at low frequency, a gate voltage $v_g$ enters the circuit solely as a current $g_{m,M1}v_g$ injected into the source node, regardless of the load on that node. Therefore, any noise current $i_n$ at the source node is equivalent to a gate voltage $v_g=i_n/g_{m,M1}$:

$$
\begin{aligned}
M_1:&\quad \frac{4kT\cdot\tfrac23g_{m,M1}}{g_{m,M1}^2}=4kT\frac{2}{3g_{m,M1}}=4kT(112\ \Omega),\\
R_1:&\quad \frac{4kT/R_1}{g_{m,M1}^2}=4kT\frac{1}{(300\ \Omega)(5.94\ \mathrm{mS})^2}=4kT(94\ \Omega).
\end{aligned}
$$

### Step 3 — Noise of the $Q_1$ stage at its base

Seen from the base of $Q_1$, the source follower is a Thevenin voltage source $A_fv_g$ in series with output resistance $R_o$:

$$
A_f=\frac{g_{m,M1}R_1}{1+g_{m,M1}R_1}=\frac{1.782}{2.782}=0.641,\qquad
R_o=R_1\parallel\frac{1}{g_{m,M1}}=108\ \Omega.
$$

Let $R_b=R_o+r_b=208\ \Omega$ be the total resistance in series with the internal base. Writing the base-emitter loop, $v=i_bR_b+v_\pi+i_eR_2$, with $i_b=v_\pi/r_\pi$, gives the series voltage at the base equivalent to each noise source of the $Q_1$ stage:

- $r_b$ and $R_2$ are voltage sources in the same loop (with $v_o=0$ and $V_A=\infty$, $v_\pi=0$ and $i_b=i_e=0$, so $v_{n,R2}$ refers 1:1 to the base): $4kT(100\ \Omega)$ each.
- Collector shot noise $2qI_{C1}$: nulling the output current requires $g_{m,Q1}v_\pi+i_c=0$, i.e. $v_\pi=-i_c/g_{m,Q1}$, so the emitter current into $R_2$ is simply $i_b=-i_c/\beta$. Thus $v_{eq}=i_c\left[\frac{1}{g_{m,Q1}}+\frac{R_b+R_2}{\beta}\right]=i_c(29.1\ \Omega)$ and $\overline{v^2}/\Delta f=2qI_{C1}(29.1\ \Omega)^2=4kT(16.3\ \Omega)$ (note that including $(R_b+R_2)/\beta$ raises this above $4kT/(2g_{m,Q1})=4kT(13.0\ \Omega)$).
- Base shot noise $2qI_{B1}$: with $v_o=0$, $v_\pi=0$, so all of $i_b$ flows through $R_o$, $r_b$, and $R_2$ ($R_b+R_2=308\ \Omega$), giving $\overline{v^2}/\Delta f=2qI_{B1}(308\ \Omega)^2=4kT(18.3\ \Omega)$.
- $R_3$: the inverting voltage gain from the Thevenin base source to the collector is $A_2=-\dfrac{\beta R_3}{R_b+r_\pi+(\beta+1)R_2}=-\dfrac{100(2\ \mathrm{k\Omega})}{12.91\ \mathrm{k\Omega}}=-15.5$, so $4kTR_3/A_2^2=4kT(8.3\ \Omega)$.

The stage total is $4kT(243\ \Omega)$ at the base of $Q_1$.

### Step 4 — Low-frequency equivalent input generators

Dividing the $Q_1$-stage noise by $A_f^2=0.410$ refers it to the gate of $M_1$:

| Source | At base of $Q_1$ | At gate of $M_1$ |
|---|---|---|
| $r_b$ | $4kT(100\ \Omega)$ | $4kT(244\ \Omega)$ |
| $R_2$ | $4kT(100\ \Omega)$ | $4kT(244\ \Omega)$ |
| $2qI_{C1}$ | $4kT(16.3\ \Omega)$ | $4kT(40\ \Omega)$ |
| $2qI_{B1}$ | $4kT(18.3\ \Omega)$ | $4kT(45\ \Omega)$ |
| $R_3$ | $4kT(8.3\ \Omega)$ | $4kT(20\ \Omega)$ |
| $M_1$ channel | — | $4kT(112\ \Omega)$ |
| $R_1$ | — | $4kT(94\ \Omega)$ |

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(799\ \Omega)=1.33\times10^{-17}\ \mathrm{V^2/Hz}\quad(3.64\ \mathrm{nV/\sqrt{Hz}}).
$$

The overall low-frequency voltage gain is inverting: $v_o/v_i=A_fA_2=-A_f|A_2|=-9.93\approx-9.9$. With no gate leakage current and, at low frequency, no capacitance, nothing can flow into the gate, so $\overline{i_i^2}/\Delta f=0$.

### Step 5 — SPICE check at low frequency

The netlist uses a level-1 NMOS ($K_P=60\ \mu\mathrm{A/V^2}$, $V_{TO}=0.7\ \mathrm{V}$, $\gamma=\lambda=0$; its thermal noise is $4kT\tfrac23g_{m,M1}$), a Gummel–Poon NPN with `IS`, `BF`, and `RB` as given, and `.temp 27.4` so that $4kT=1.66\times10^{-20}\ \mathrm{V\cdot C}$. Tuning $V_i$ to $2.56435\ \mathrm{V}$ sets $I_{C1}=1.000\ \mathrm{mA}$ (at $27.4^\circ\mathrm{C}$, SPICE uses $kT/q=25.90\ \mathrm{mV}$ and includes $I_{B1}r_b=1\ \mathrm{mV}$, so $V_i$ is a few mV below the hand estimate). For $\overline{v_i^2}$, the input is an ideal voltage source and SPICE's `inoise_spectrum` squared is directly $\overline{v_i^2}/\Delta f$. For $\overline{i_i^2}$, the gate is driven by an ac current source with the dc bias supplied through a $1\ \mathrm{T\Omega}$ resistor (or a large ideal inductor at high frequency), and SPICE divides the output noise by the transimpedance.

```spice
* grsim-11-09 BiCMOS Darlington noise
VDD vdd 0 5
VI in 0 dc 2.56435 ac 1
M1 vdd in s 0 nm W=100u L=1u
R1 s 0 300
Q1 c s e qn
R2 e 0 100
R3 vdd c 2k
* for part 2: add CGS in s 150f, CSB s 0 50f, and cjc=50f mjc=0 tf=14.62p in qn
.model nm nmos level=1 vto=0.7 kp=60u lambda=0 gamma=0
.model qn npn is=1e-16 bf=100 rb=100
.temp 27.4
.noise v(c) VI dec 10 1k 100k
.end
```

SPICE gives $g_{m,M1}=5.92\ \mathrm{mS}$, $g_{m,Q1}=38.61\ \mathrm{mS}$, and $\overline{v_i^2}/\Delta f=1.33\times10^{-17}\ \mathrm{V^2/Hz}$ ($3.65\ \mathrm{nV/\sqrt{Hz}}$), flat over frequency, matching the hand calculation; the current-driven run gives $\overline{i_i^2}/\Delta f=1.66\times10^{-32}\ \mathrm{A^2/Hz}$, equal to the $1\ \mathrm{T\Omega}$ bias resistor's own $4kT/R$, confirming zero input noise current from the circuit itself.

### Step 6 — Adding the capacitances

$C_{gs}=150\ \mathrm{fF}$ and $C_{sb}=50\ \mathrm{fF}$ are added as explicit capacitors. For $Q_1$, setting `cjc=50f mjc=0` in `.model qn` makes $C_\mu=50\ \mathrm{fF}$ a constant collector-base junction capacitance (at the internal base node, since SPICE's default `xcjc=1`), and $C_\pi$ follows from $f_T=10\ \mathrm{GHz}$ at the SPICE operating point $g_{m,Q1}=38.61\ \mathrm{mS}$:

$$
C_\pi=\frac{g_{m,Q1}}{2\pi f_T}-C_\mu=\frac{38.61\ \mathrm{mS}}{2\pi(10\ \mathrm{GHz})}-50\ \mathrm{fF}=0.564\ \mathrm{pF},\qquad
\mathrm{TF}=\frac{C_\pi}{g_{m,Q1}}=\frac{1}{2\pi f_T}-\frac{C_\mu}{g_{m,Q1}}=14.62\ \mathrm{ps}
$$

(using the hand value $g_{m,Q1}=38.5\ \mathrm{mS}$ gives $C_\pi=0.562\ \mathrm{pF}$ and the same $\mathrm{TF}=14.62\ \mathrm{ps}$).

As the frequency approaches $f_T$, the current gain of $Q_1$ rolls off and the overall gain drops, so downstream noise — overwhelmingly collector shot noise $2qI_{C1}$ (about 70% of $\overline{v_i^2}$ at the doubling point) together with $R_3$ — is referred to the input with a rapidly growing factor. The SPICE input-referred voltage noise density is:

| $f$ | 0.1 GHz | 1 GHz | 3.16 GHz | 6.31 GHz | 8.34 GHz | 10 GHz |
|---|---|---|---|---|---|---|
| $\overline{v_i^2}/\Delta f$ ($\mathrm{V^2/Hz}$) | $1.33\times10^{-17}$ | $1.39\times10^{-17}$ | $1.80\times10^{-17}$ | $2.43\times10^{-17}$ | $2.66\times10^{-17}$ | $2.75\times10^{-17}$ |

$\overline{v_i^2}$ stays flat up to about $1\ \mathrm{GHz}$ and reaches twice its low-frequency value ($2\times1.329\times10^{-17}=2.66\times10^{-17}\ \mathrm{V^2/Hz}$) at **$8.34\ \mathrm{GHz}$** ($\approx 8.3\ \mathrm{GHz}$), close to $f_T$. (Note: if `mjc=0` is omitted and SPICE's default `mjc=0.33`, `vjc=0.75 V` are left active, $V_{CB}\approx2.12\ \mathrm{V}$ reduces $C_\mu$ to $32.1\ \mathrm{fF}$ and shifts the doubling frequency down to $6.8\ \mathrm{GHz}$.)

### Step 7 — Equivalent input noise current at that frequency

At high frequency the gate is no longer an open circuit: $C_{gs}$ and, through the follower, $C_{sb}$ and the input capacitance of $Q_1$ lower the input impedance so stage noise (mainly collector shot noise, about 68% of the total) refers to the input as an equivalent noise current. The current-driven SPICE run gives

$$
\frac{\overline{i_i^2}}{\Delta f}\approx4.2\times10^{-22}\ \mathrm{A^2/Hz}\quad(\approx20.5\ \mathrm{pA/\sqrt{Hz}})\quad\text{at }8.34\ \mathrm{GHz},
$$

rising from $3.9\times10^{-22}\ \mathrm{A^2/Hz}$ at $8\ \mathrm{GHz}$ to $4.8\times10^{-22}\ \mathrm{A^2/Hz}$ at $9\ \mathrm{GHz}$ (or $\approx 3.0\times10^{-22}\ \mathrm{A^2/Hz}$ at $6.8\ \mathrm{GHz}$ if default `mjc=0.33` is used). Both high-frequency numbers depend on how SPICE models $C_\pi$ (via `TF`) and $C_\mu$ (constant vs. voltage-dependent), so they represent simulator-dependent estimates within that modeling sensitivity.
