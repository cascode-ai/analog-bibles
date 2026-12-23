# Detailed solution - G210

We apply the zero-value time-constant (ZVTC) method ($f_{-3\text{dB}} \approx 1/(2\pi T_0)$ with $T_0 = \sum_k C_k R_{k0}$, where each $R_{k0}$ is the driving-point resistance across $C_k$ with $v_i = 0$ and all other capacitors open-circuited) to the Darlington stage with bleed resistor $R_B$ included. Adding $R_B$ raises $I_{C1}$ to $50\ \mu$A (increasing $g_{m1}$ and $C_{\pi1}$ while reducing $r_{\pi1}$) and shunts $r_{\pi2}$ to ac ground at the intermediate node $e_1$. The three small-signal nodes are $b_1$ (base of $Q_1$), $e_1$ (emitter of $Q_1$ / base of $Q_2$), and $c$ (shared collector output).

### Step 1 — Small-signal parameters, capacitances, and low-frequency gain

With $V_T = 26$ mV, $\beta = 100$, $I_{C1} = 50\ \mu$A, and $I_{C2} = 1$ mA:

$$
g_{m1}=\frac{I_{C1}}{V_T}=\frac{50\ \mu\mathrm A}{26\ \mathrm{mV}}=1.923\ \mathrm{mA/V},\qquad r_{\pi1}=\frac{\beta}{g_{m1}}=52\ \mathrm{k\Omega},
$$

$$
g_{m2}=\frac{I_{C2}}{V_T}=\frac{1\ \mathrm{mA}}{26\ \mathrm{mV}}=38.46\ \mathrm{mA/V},\qquad r_{\pi2}=\frac{\beta}{g_{m2}}=2.6\ \mathrm{k\Omega},
$$

$$
R_{E1}\equiv r_{\pi2}\parallel R_B=2.6\ \mathrm{k\Omega}\parallel 15\ \mathrm{k\Omega}=2.216\ \mathrm{k\Omega}\approx 2.22\ \mathrm{k\Omega}.
$$

From $\omega_T = 2\pi f_T = g_m/(C_\pi + C_\mu)$ at $I_C = 1$ mA (the bias point of $Q_2$),

$$
C_{\pi2}+C_\mu=\frac{g_{m2}}{2\pi f_T}=\frac{38.46\ \mathrm{mA/V}}{2\pi(500\ \mathrm{MHz})}=12.24\ \mathrm{pF}\implies C_{\pi2}=12.24\ \mathrm{pF}-0.4\ \mathrm{pF}=11.84\ \mathrm{pF},
$$

$$
\tau_F=\frac{C_{\pi2}-C_{je}}{g_{m2}}=\frac{(11.84-2)\ \mathrm{pF}}{38.46\ \mathrm{mA/V}}=255.9\ \mathrm{ps}\approx 256\ \mathrm{ps},
$$

$$
C_{\pi1}=\tau_Fg_{m1}+C_{je}=(255.9\ \mathrm{ps})(1.923\ \mathrm{mA/V})+2\ \mathrm{pF}=2.49\ \mathrm{pF}.
$$

Looking into $Q_1$'s base, the input resistance is

$$
R_i=r_{\pi1}+(\beta+1)R_{E1}=52\ \mathrm{k\Omega}+101(2.216\ \mathrm{k\Omega})=275.8\ \mathrm{k\Omega}.
$$

The emitter current $i_{e1}=(\beta+1)i_{b1}$ divides between $r_{\pi2}$ and $R_B$, so $i_{b2}=(\beta+1)\dfrac{R_B}{R_B+r_{\pi2}}i_{b1}=101\cdot\dfrac{15}{17.6}\,i_{b1}=86.08\,i_{b1}$. Since both collectors are tied to node $c$ and $r_o=\infty$, the total short-circuit output current is

$$
i_o=i_{c1}+i_{c2}=\beta i_{b1}+\beta i_{b2}=(100+8608)\,i_{b1}=8708\,i_{b1},
$$

and with $i_{b1}=v_i/(R_S+R_i)=v_i/375.8\ \mathrm{k\Omega}$, the low-frequency voltage gain is

$$
A_{v0}=\frac{v_o}{v_i}=-\frac{8708\,R_L}{R_S+R_i}=-\frac{8708\times 3\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}+275.8\ \mathrm{k\Omega}}=-69.5.
$$

### Step 2 — Zero-value resistances

Set $v_i = 0$ and evaluate the resistance seen by each capacitor in turn (using unrounded intermediates):

- $C_{\pi1}$ ($b_1$ to $e_1$): $r_{\pi1}$ lies directly across $b_1$–$e_1$, in parallel with the external path through $R_S$ and $R_{E1}$. Injecting an external test current $i_{\text{ext}}$ into $b_1$ and out of $e_1$ gives $v_{b1}=i_{\text{ext}}R_S$ and, by KCL at $e_1$ (since $g_{m1}v_{\pi1}$ also enters $e_1$ while $r_{o1}=\infty$), $v_{e1}=(g_{m1}v_{\pi1}-i_{\text{ext}})R_{E1}$. Thus $v_{\pi1}=v_{b1}-v_{e1}=i_{\text{ext}}(R_S+R_{E1})-g_{m1}R_{E1}v_{\pi1}$, yielding $v_{\pi1}/i_{\text{ext}}=(R_S+R_{E1})/(1+g_{m1}R_{E1})$ and
$$
R_{\pi1}=r_{\pi1}\parallel\frac{R_S+R_{E1}}{1+g_{m1}R_{E1}}=52\ \mathrm{k\Omega}\parallel\frac{102.2\ \mathrm{k\Omega}}{5.261}=52\ \mathrm{k\Omega}\parallel 19.43\ \mathrm{k\Omega}=14.1\ \mathrm{k\Omega}.
$$
- $C_{\mu1}$ ($b_1$ to $c$): Because $r_{o1}=r_{o2}=\infty$, the circuit is unilateral from $b_1$ to $c$, with resistance $R_A=R_S\parallel R_i=100\ \mathrm{k\Omega}\parallel 275.8\ \mathrm{k\Omega}=73.4\ \mathrm{k\Omega}$ at $b_1$, output resistance $R_L=3\ \mathrm{k\Omega}$ at $c$, and composite transconductance $G_m=i_o/v_{b1}=8708/R_i=31.6$ mA/V (note that $G_mR_LR_A=|A_{v0}|R_S=6.95$ MΩ). Therefore,
$$
R_{\mu1}=R_A+R_L+G_mR_LR_A=73.4\ \mathrm{k\Omega}+3\ \mathrm{k\Omega}+6.95\ \mathrm{M\Omega}=7.03\ \mathrm{M\Omega}.
$$
- $C_{\pi2}$ ($e_1$ to ground): Looking up into $Q_1$'s emitter with $v_i=0$ gives $(R_S+r_{\pi1})/(\beta+1)=152\ \mathrm{k\Omega}/101=1.505\ \mathrm{k\Omega}\approx 1.50\ \mathrm{k\Omega}$, in parallel with $R_{E1}=r_{\pi2}\parallel R_B=2.216\ \mathrm{k\Omega}$:
$$
R_{\pi2}=r_{\pi2}\parallel R_B\parallel\frac{R_S+r_{\pi1}}{\beta+1}=2.216\ \mathrm{k\Omega}\parallel 1.505\ \mathrm{k\Omega}=896\ \Omega.
$$
- $C_{\mu2}$ ($e_1$ to $c$): The path from $e_1$ to $c$ is again unilateral ($r_{o1}=r_{o2}=\infty$), with resistance $R_{\pi2}=896\ \Omega$ at $e_1$ and $R_L=3\ \mathrm{k\Omega}$ at $c$. A voltage $v_{e1}$ at node $e_1$ causes $Q_2$ to sink $g_{m2}v_{e1}$ from $c$, while reverse-driving $Q_1$'s emitter so that $i_{b1}=-v_{e1}/(R_S+r_{\pi1})$; thus $Q_1$'s collector current $\beta i_{b1}=-\beta v_{e1}/(R_S+r_{\pi1})$ opposes $i_{c2}$ at the shared output node. The net short-circuit transconductance from $e_1$ to $c$ is $G_m'=g_{m2}-\beta/(R_S+r_{\pi1})=38.46-0.66=37.80$ mA/V, so
$$
R_{\mu2}=R_{\pi2}+R_L+G_m'R_LR_{\pi2}=(0.90+3.00+101.64)\ \mathrm{k\Omega}=105.5\ \mathrm{k\Omega}\ (\approx 106\ \mathrm{k\Omega}).
$$
- $C_{cs1}$, $C_{cs2}$ ($c$ to ac ground): With $r_{o1}=r_{o2}=\infty$, both collector-substrate capacitances see $R_L=3$ kΩ each.

### Step 3 — Sum of time constants

| Capacitor | Value | Resistance | Time constant |
|---|---|---|---|
| $C_{\pi1}$ | 2.49 pF | 14.1 kΩ | 35.2 ns |
| $C_{\mu1}$ | 0.4 pF | 7.03 MΩ | 2811 ns |
| $C_{\pi2}$ | 11.84 pF | 896 Ω | 10.6 ns |
| $C_{\mu2}$ | 0.4 pF | 105.5 kΩ | 42.2 ns |
| $C_{cs1}$, $C_{cs2}$ | 1 pF each | 3 kΩ | 3 ns each |

$$
T_0=(35.2+2811+10.6+42.2+3+3)\ \mathrm{ns}=2905\ \mathrm{ns},\qquad
f_{-3\text{dB}}\approx\frac{1}{2\pi T_0}=54.8\ \mathrm{kHz}.
$$

An exact nodal analysis also gives $54.85\ \mathrm{kHz}\approx 54.8\ \mathrm{kHz}$ (one dominant real pole at $-54.85$ kHz and a high-frequency complex pair near $-89.2\pm j12.8$ MHz), confirming that $C_{\mu1}$ creates a clearly dominant pole. Without $R_B$ ($I_{C1}\approx 10\ \mu$A), the larger $r_{\pi1}=260\ \mathrm{k\Omega}$ lowers the low-frequency gain to $-49.1$ and yields $R_{\mu1}\approx 5.0\ \mathrm{M\Omega}$ and $f_{-3\text{dB}}\approx 73$ kHz; adding the bleed resistor raises the gain to $-69.5$ and with it the Miller multiplication of $C_{\mu1}$, so the bandwidth drops from about 73 kHz to 55 kHz.
