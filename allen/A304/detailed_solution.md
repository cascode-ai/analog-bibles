# Detailed solution - A304

Treat each gain-enhanced cascode as a regulated cascode: the enhancement amplifier multiplies the cascode's output resistance by its gain $A$ (more accurately $1+A$), and makes the cascode source a very low impedance. The output resistance is then the regulated p-channel cascode (M9 over M11) in parallel with the regulated n-channel cascode (M7 over the folding node), the gain is the short-circuit transconductance times $R_{out}$, and the dominant pole and GB follow from $R_{out}$ and $C_L$. When computing $R_{out}$ ($v_{IN}=0$), the gates of M10/M11 are treated as an ac ground (i.e., ignoring coupling from the shared upper amplifier into M8), as in the textbook's regulated-cascode treatment that the stated upper-amplifier gain presumes; Step 5 analyses the exact drawn connection.

### Step 1 — Enhancement gains

$$
A_{up}=0.5g_{mN}r_{dsN}=0.5(100\ \mu\mathrm{S})(2\ \mathrm{M\Omega})=100,\qquad
A_{low}=0.5g_{mP}r_{dsP}=0.5(25\ \mu\mathrm{S})(0.5\ \mathrm{M\Omega})=6.25.
$$

### Step 2 — Output resistance

Looking up from $v_{OUT}$: p-channel cascode M9 over M11. Looking down: n-channel cascode M7 over the right folding node, where the drain of M1 ($r_{ds1}$, p-channel) and the current sink M5 ($r_{ds5}$, n-channel) are in parallel ($r_{ds1}\parallel r_{ds5} = 0.5\ \mathrm{M\Omega}\parallel 2\ \mathrm{M\Omega} = 0.4\ \mathrm{M\Omega}$):

$$
\begin{aligned}
R_{up}&\approx A_{up}g_{m9}r_{ds9}r_{ds11}=100(25\ \mu\mathrm{S})(0.5\ \mathrm{M\Omega})(0.5\ \mathrm{M\Omega})=0.625\ \mathrm{G\Omega},\\
R_{down}&\approx A_{low}g_{m7}r_{ds7}(r_{ds1}\parallel r_{ds5})=6.25(100\ \mu\mathrm{S})(2\ \mathrm{M\Omega})(0.4\ \mathrm{M\Omega})=0.50\ \mathrm{G\Omega},\\
R_{out}&=0.625\ \mathrm{G\Omega}\parallel 0.50\ \mathrm{G\Omega}=\frac{5}{18}\ \mathrm{G\Omega}=0.2778\ \mathrm{G\Omega}\approx 0.278\ \mathrm{G\Omega}\ (0.28\ \mathrm{G\Omega}).
\end{aligned}
$$

### Step 3 — Differential gain

In [Fig. 1], the non-inverting input $v_{IN}^+$ drives M2 (whose drain connects to the left folding node at M6's source and M4's drain), and the inverting input $v_{IN}^-$ drives M1 (whose drain crosses over to the right folding node at M7's source and M5's drain). With the output shorted ($v_{OUT}=0$), the regulated cascode source resistance seen from each folding node is approximately $1/[g_{mN}(1+A_{low})] = 1.38\ \mathrm{k\Omega} \approx 1.4\ \mathrm{k\Omega}$, far below $r_{ds1}\parallel r_{ds5} = r_{ds2}\parallel r_{ds4} = 0.4\ \mathrm{M\Omega}$. Hence essentially all of both input half-currents reach the output in phase (M2's through M6 and the M8–M11 current mirror, M1's directly through M7). The short-circuit transconductance is therefore $G_m = g_{m1} = g_{m2} = g_{mP}$ (p-channel input pair, positive/non-inverting polarity):

$$
A_v=g_{mP}R_{out}=(25\ \mu\mathrm{S})(0.2778\ \mathrm{G\Omega})=6.94\times 10^3\approx 6.9\times 10^3\ \mathrm{V/V}.
$$

### Step 4 — Dominant pole and GB

With only $C_L$ specified, the output is the only high-impedance capacitive node:

$$
p_{dom}=-\frac{1}{R_{out}C_L}=-\frac{1}{(0.2778\ \mathrm{G\Omega})(10\ \mathrm{pF})}=-360\ \mathrm{rad/s}\ (57\ \mathrm{Hz}),
$$
$$
GB=A_v|p_{dom}|=\frac{g_{mP}}{C_L}=\frac{25\ \mu\mathrm{S}}{10\ \mathrm{pF}}=2.5\times 10^6\ \mathrm{rad/s}\ (0.40\ \mathrm{MHz}).
$$

Using $1+A$ in place of $A$ gives $R_{up}=0.631\ \mathrm{G\Omega}$, $R_{down}=0.580\ \mathrm{G\Omega}$, $R_{out}=0.302\ \mathrm{G\Omega}\approx 0.30\ \mathrm{G\Omega}$, $A_v=7.56\times 10^3\approx 7.6\times 10^3\ \mathrm{V/V}$, and $p_{dom}=-331\ \mathrm{rad/s}\approx -330\ \mathrm{rad/s}$; $GB$ is unchanged.

### Step 5 — The connection as drawn

The result above assumes the gates of M10/M11 remain at ac ground when computing $R_{out}$. As drawn in [Fig. 1], however, the single upper amplifier senses $v_{s9}$ (M11 drain / M9 source) and drives both M8's and M9's gates ($v_{g8}=v_{g9}=-A_{up}v_{s9}$), while the M10/M11 mirror gate $v_{gm}$ is tied to M8's drain. When a test voltage moves $v_{OUT}$ with $v_{IN}=0$, the left lower regulated cascode holds the left-branch current nearly constant ($i_{d6}\approx 0$ since $R_{down,L}\approx 0.58\ \mathrm{G\Omega}$). Setting $i_{d10}=g_{mP}v_{gm}+v_{s8}/r_{dsP}=0$ gives $v_{s8}=-g_{mP}r_{dsP}v_{gm}$, and substituting into $i_{d8}=g_{mP}(v_{g8}-v_{s8})+(v_{gm}-v_{s8})/r_{dsP}=0$ gives

$$
v_{gm}=-\frac{g_{mP}r_{dsP}}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\,v_{g8}
=\frac{A_{up}\,g_{mP}r_{dsP}}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\,v_{s9}.
$$

Consequently, M11's small-signal drain current $i_{d11}=g_{mP}v_{gm}+v_{s9}/r_{dsP}$ sees an effective output conductance

$$
g_{ds11,\text{eff}}=\frac{1}{r_{dsP}}\left[1+\frac{A_{up}(g_{mP}r_{dsP})^2}{(g_{mP}r_{dsP})^2+g_{mP}r_{dsP}+1}\right]
=\frac{93.05}{r_{dsP}}\approx\frac{1+A_{up}}{r_{dsP}},
$$

so $R_{11,\text{eff}}=r_{dsP}/93.05=5.37\ \mathrm{k\Omega}$, cancelling the upper enhancement factor $1+A_{up}$:

$$
R_{up,\text{drawn}}=r_{dsP}+R_{11,\text{eff}}+(1+A_{up})g_{mP}r_{dsP}R_{11,\text{eff}}=7.29\ \mathrm{M\Omega}\approx\frac{(g_{mP}r_{dsP}+1)^2}{g_{mP}}.
$$

In parallel with $R_{down}=0.582\ \mathrm{G\Omega}$, this yields $R_{out}=7.20\ \mathrm{M\Omega}\approx 7.2\ \mathrm{M\Omega}$, $A_v\approx 180$ (exact linear MNA gives $G_m=24.8\ \mu\mathrm{S}$, $A_v=179$), and $p_{dom}=-1.39\times 10^4\ \mathrm{rad/s}\approx -1.4\times 10^4\ \mathrm{rad/s}$ ($2.21\ \mathrm{kHz}\approx 2.2\ \mathrm{kHz}$), with the same $GB\approx 2.5\ \mathrm{Mrad/s}$ ($0.40\ \mathrm{MHz}$). With M8's gate placed on a fixed bias instead, $v_{g8}=0$ keeps $v_{gm}=0$ during the $R_{out}$ test, restoring the regulated-cascode values ($R_{out}=0.299\ \mathrm{G\Omega}$, $A_v=7.70\times 10^3$, $f_{-3\mathrm{dB}}=53\ \mathrm{Hz}$).
