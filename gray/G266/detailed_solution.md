# Detailed solution - G266

$R_E$ senses the emitter current of $Q_2$ and $R_F$ returns a current to the base of $Q_1$: shunt–series feedback (a current amplifier). Use the $g$-parameters of the network $R_F$, $R_E$, with $g_{11f}$ and $g_{22f}$ loading the basic amplifier and $g_{12f}$, referred to the collector current, as $f$. Because the loop senses the emitter current $i_{e2}=i_{c2}+i_{b2}$ rather than the collector current $i_{c2}$ alone, the output impedance at $Q_2$'s collector is bounded by the base-current path of $Q_2$ and cannot be obtained from the two-port shortcut $(1+T)z_{oa}$.

### Step 1 — Small-signal parameters

$g_m=I_C/V_T=38.46$ mA/V, $r_\pi=\beta/g_m=5.2\ \mathrm{k\Omega}$, $r_o=V_A/I_C=100\ \mathrm{k\Omega}$ for both devices; $\alpha_2=200/201$.

### Step 2 — Feedback network

$$
g_{11f}=\frac1{R_E+R_F}=\frac1{5.2\ \mathrm{k\Omega}},\qquad g_{22f}=R_E\parallel R_F=192.3\ \Omega,
$$

$$
f=-\frac{R_E}{R_E+R_F}\cdot\frac1{\alpha_2}=-\frac{200}{5200}\cdot\frac{201}{200}=-0.0387,\qquad \frac1f=-25.9 .
$$

With the input node shorted ($v_{b1}=0$), a positive emitter current $i_{e2}=i_o/\alpha_2$ flowing down into $R_E\parallel R_F$ raises $v_{e2}>0$ and injects current into the input node through $R_F$. In the two-port $g$-parameter convention, $i_f=i_{1f}$ is defined leaving the input summing node into the feedback network ($i_i=i_s-i_f$), so $i_f=-v_{e2}/R_F<0$, making $g_{12f}$ and $f$ negative (pairing with $a<0$ to give negative feedback, $T=af>0$); the factor $1/\alpha_2$ refers the sensed emitter current to $i_o$.

### Step 3 — Basic amplifier

With an ideal current-source drive ($y_S=0$), the input node sees $(R_E+R_F)\parallel r_{\pi1}=5.2\ \mathrm{k\Omega}\parallel5.2\ \mathrm{k\Omega}=2.6\ \mathrm{k\Omega}$. $Q_2$, with $g_{22f}$ in its emitter, presents

$$
R_{in2}=r_{\pi2}+(\beta+1)(192.3\ \Omega)=43.9\ \mathrm{k\Omega},
$$

so the collector of $Q_1$ sees $R_{L1}\parallel r_{o1}\parallel R_{in2}=10\ \mathrm{k\Omega}\parallel100\ \mathrm{k\Omega}\parallel43.9\ \mathrm{k\Omega}=7.53\ \mathrm{k\Omega}$. Following the signal ($v_{be1}=i(2.6\ \mathrm{k\Omega})$, $v_{c1}=-g_{m1}v_{be1}(7.53\ \mathrm{k\Omega})$, $i_o=\beta v_{c1}/R_{in2}$):

$$
a=-(2.6\ \mathrm{k\Omega})(38.46\ \mathrm{mA/V})(7.53\ \mathrm{k\Omega})\frac{200}{43.9\ \mathrm{k\Omega}}=-3434 .
$$

### Step 4 — Loop transmission and current gain

$$
T=af=(-3434)(-0.0387)=133,\qquad \frac{i_o}{i_s}=\frac{a}{1+T}=\frac{-3434}{133.7}=-25.7 .
$$

The return ratios of the controlled sources give similar loop transmissions (131 for $g_{m1}$, 142 for $g_{m2}$), and a direct nodal solution gives $i_o/i_s=-25.68$. The negative sign reflects the reference direction of $i_o$ (into the collector of $Q_2$).

### Step 5 — Input impedance

$$
Z_{in}=\frac{2.6\ \mathrm{k\Omega}}{1+T}=\frac{2600\ \Omega}{133.7}=19.4\ \Omega .
$$

### Step 6 — Output impedance

Without feedback, the collector of $Q_2$ (emitter resistance $192.3\ \Omega$, base driven from $R_{L1}\parallel r_{o1}$) presents

$$
z_{oa}\approx r_{o2}\left[1+\frac{g_{m2}(192.3\ \Omega)\,r_{\pi2}}{r_{\pi2}+R_{L1}\parallel r_{o1}+192.3\ \Omega}\right]=366\ \mathrm{k\Omega}.
$$

The two-port result $(1+T)z_{oa}=49$ MΩ is not achievable. The loop senses and holds the emitter current $i_{e2}=i_{c2}+i_{b2}$ constant rather than $i_{c2}$ alone: a collector test voltage $v$ drives $v/r_{o2}$ through $r_{o2}$, the loop cancels it in the emitter by setting $i_{b2}+g_{m2}v_{be2}=(1+1/\beta)g_{m2}v_{be2}=-v/r_{o2}$, and the remaining net collector current $i_{c2}=-i_{b2}=v/[(\beta+1)r_{o2}]$ exits through the base of $Q_2$ and bypasses $R_E$. Hence $Z_{out}<(\beta+1)r_{o2}=20.1$ MΩ even for infinite loop gain.

To obtain the exact finite-gain value, apply Blackman's formula with respect to $g_{m1}$. With $g_{m1}=0$, the emitter sees $R_e'=R_E\parallel(R_F+r_{\pi1})=196.2\ \Omega$, giving $Z_{out}(g_{m1}=0)=371.0\ \mathrm{k\Omega}$ and $T_{g_{m1}}(\text{out short})=130.8$. Crucially, opening $Q_2$'s collector ($i_{c2}=0$) does not break the feedback loop because $i_{b2}$ still flows into the emitter ($i_{e2}=i_{b2}$): $Q_2$'s base sees $R_{in2,\text{open}}=r_{\pi2}+R_e'=5.40\ \mathrm{k\Omega}$, $Q_1$'s collector sees $R_{L1}\parallel r_{o1}\parallel R_{in2,\text{open}}=3.39\ \mathrm{k\Omega}$, and the open-collector return ratio is

$$
T_{g_{m1}}(\text{out open})=g_{m1}(R_{L1}\parallel r_{o1}\parallel R_{in2,\text{open}})\frac{R_e'}{R_{in2,\text{open}}}\frac{r_{\pi1}}{R_F+r_{\pi1}}=2.414 .
$$

Therefore (matching exact nodal analysis),

$$
Z_{out}=Z_{out}(g_{m1}=0)\,\frac{1+T_{g_{m1}}(\text{out short})}{1+T_{g_{m1}}(\text{out open})}=371.0\ \mathrm{k\Omega}\times\frac{1+130.8}{1+2.414}=14.3\ \mathrm{M\Omega}.
$$

Summary: $i_o/i_s\approx-25.7$, $T\approx133$, $Z_{in}\approx19.4\ \Omega$, $Z_{out}\approx14.3$ MΩ.
