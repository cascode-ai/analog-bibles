# Detailed solution - A302

Design in the usual order: the slew rate gives $I$, GB gives the input pair, the output limits give the devices in series with the output (with the extra threshold of the M8–M11 cascode mirror at the lower limit), $V_{ic}(\min)$ gives the tail M5, $V_{ic}(\max)$ is checked, and the bias devices M12–M15 follow from the mirror ratios. Then compute $R_{out}$ and the gain. All $L=1$ µm, $S=W/L$, square law $i_D=\frac{K'W}{2L}(v_{GS}-V_T)^2$, with $\lambda$ used only for $r_{ds}$.

### Step 1 — Bias current from the slew rate

With the input overdriven the output can source or sink $I$: for example, if M2 takes all of $I$, M7 carries $1.5I-I=0.5I$ while M11 mirrors $1.5I$ from the M6 branch, a net $-I$ at the output. Hence

$$
I=SR\cdot C_L=(10\ \mathrm{V/\mu s})(10\ \mathrm{pF})=100\ \mu\mathrm A,
$$

so M3 and M4 carry 150 µA, and the cascode branches carry 100 µA at rest and up to 150 µA when slewing.

### Step 2 — Input pair from GB

$$
g_{m1}=2\pi(10\ \mathrm{MHz})(10\ \mathrm{pF})=628\ \mu\mathrm S,\qquad
S_1=S_2=\frac{g_{m1}^2}{2K'_N(0.5I)}=\frac{(628\ \mu\mathrm S)^2}{2(110\ \mu\mathrm{A/V^2})(50\ \mu\mathrm A)}=35.9\;\Rightarrow\;W_1=W_2=36\ \mu\mathrm m .
$$

### Step 3 — Upper output limit: M3, M4, M6, M7

$V_{out}(\max)=+2$ V leaves 1 V across M4 and M7, 0.5 V each. M4 carries 150 µA:

$$
S_3=S_4=\frac{2(150\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(0.5\ \mathrm V)^2}=24 .
$$

M7 can carry up to 150 µA when slewing, so $S_6=S_7=24$ as well (16 if sized for 100 µA).

### Step 4 — Lower output limit: M8–M11

In the cascode mirror M8 and M10 are diode-connected, so the gate of M9 is at $V_{G9}=V_{SS}+V_{GS10}+V_{GS8}$. With matched devices M8–M11 ($V_{GS8}=V_{GS9}$ at equal branch currents), the source of M9 sits at $V_{S9}=V_{G9}-V_{GS9}=V_{SS}+V_{GS10}$ (keeping M11 well in saturation, since $V_{DS11}=V_{TN}+V_{ov}>V_{ov}$). M9 remains saturated down to

$$
V_{out}(\min)=V_{G9}-V_{TN}=V_{SS}+V_{GS10}+V_{ov9}=V_{SS}+V_{TN}+2V_{ov}=-2\ \mathrm V\;\Rightarrow\;V_{ov}=\frac{1-0.7}{2}=0.15\ \mathrm V,
$$

splitting the headroom left after the extra $V_{TN}$ equally. At the worst-case 150 µA:

$$
S_8=S_9=S_{10}=S_{11}=\frac{2(150\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(0.15\ \mathrm V)^2}=121.2\;\Rightarrow\;W_8=W_9=W_{10}=W_{11}=122\ \mu\mathrm m .
$$

Rounding up to 122 µm ensures $V_{out}(\min)=-2.001\ \mathrm V\le -2\ \mathrm V$ even at the worst-case 150 µA (and $-2.056\ \mathrm V$ at the quiescent 100 µA).

### Step 5 — Common-mode range: M5 and the check of $V_{ic}(\max)$

$V_{GS1}=0.7+\sqrt{2(50\ \mu\mathrm A)/(110\ \mu\mathrm{A/V^2}\cdot36)}=0.859$ V, so

$$
V_{ic}(\min)=V_{SS}+V_{DS5}(\mathrm{sat})+V_{GS1}=-1\ \mathrm V\;\Rightarrow\;V_{DS5}(\mathrm{sat})=1.141\ \mathrm V,\qquad
S_5=\frac{2(100\ \mu\mathrm A)}{(110\ \mu\mathrm{A/V^2})(1.141\ \mathrm V)^2}=1.40\;\Rightarrow\;W_5=1.4\ \mu\mathrm m .
$$

M12 and M13 carry the same current $I$ at the same $V_{GS}$, so $W_{12}=W_{13}=1.4\ \mu\mathrm m$. For the upper limit, M1's drain is the folding node at $V_{G6}+V_{SG6}$; with $V_{G6}=1.3$ V (Step 6) and $V_{SG6}=0.7+\sqrt{2(100\ \mu\mathrm A)/(50\ \mu\mathrm{A/V^2}\cdot24)}=1.11$ V it sits at 2.41 V, so M1 stays saturated up to $V_{ic}\approx2.41+0.7=3.11$ V, above the required +2 V.

### Step 6 — Bias devices M14, M15

M14 (diode, $I$) mirrors to M3, M4 ($1.5I$): $S_{14}=24/1.5=16$. M15 (diode, $I$) sets the M6/M7 gates so that M4 is at the edge of saturation when M7 carries 150 µA:

$$
V_{SG15}=V_{SD4}(\mathrm{sat})+V_{SG7}=0.5+(0.7+0.5)=1.7\ \mathrm V\;\Rightarrow\;
S_{15}=\frac{2(100\ \mu\mathrm A)}{(50\ \mu\mathrm{A/V^2})(1.0\ \mathrm V)^2}=4,
$$

placing $V_{G6}=V_{G7}=3-1.7=1.3$ V. Hence M7 stays saturated up to $V_{out}(\max)=V_{G7}+|V_{TP}|=1.3+0.7=+2.0$ V (while $V_{SD4}=0.59$ V at rest and $0.50$ V at 150 µA, so M4 remains saturated). The supply current is $I$ (M14) $+I$ (M15) $+3I$ (M3, M4) $=5I$, so $P_{diss}=(6\ \mathrm V)(500\ \mu\mathrm A)=3.0$ mW.

| $W_1=W_2$ | $W_3=W_4$ | $W_6=W_7$ | $W_8$–$W_{11}$ | $W_5=W_{12}=W_{13}$ | $W_{14}$ | $W_{15}$ |
|---|---|---|---|---|---|---|
| 36 µm | 24 µm | 24 µm | 122 µm | 1.4 µm | 16 µm | 4 µm |

### Step 7 — Output resistance and gain

Using $g_m=\sqrt{2K'S I_D}$ and $r_{ds}=1/(\lambda I_D)$ at the quiescent currents ($I_{D1}=I_{D2}=50\ \mu\mathrm A$, $I_{D3}=I_{D4}=150\ \mu\mathrm A$, $I_{D6\text{--}11}=100\ \mu\mathrm A$):
- $g_{m1}=\sqrt{2(110\ \mu\mathrm{A/V^2})(36)(50\ \mu\mathrm A)}=629\ \mu\mathrm S$ ($GB=g_{m1}/(2\pi C_L)=10.02$ MHz);
- $g_{m9}=\sqrt{2(110\ \mu\mathrm{A/V^2})(122)(100\ \mu\mathrm A)}=1.64$ mS, $r_{ds9}=r_{ds11}=1/(0.04\ \mathrm{V^{-1}}\cdot100\ \mu\mathrm A)=250$ kΩ;
- $g_{m7}=\sqrt{2(50\ \mu\mathrm{A/V^2})(24)(100\ \mu\mathrm A)}=490\ \mu\mathrm S$, $r_{ds7}=1/(0.05\ \mathrm{V^{-1}}\cdot100\ \mu\mathrm A)=200$ kΩ, $r_{ds2}=500$ kΩ, $r_{ds4}=133$ kΩ, so $r_{ds2}\parallel r_{ds4}=500\ \mathrm{k\Omega}\parallel133\ \mathrm{k\Omega}=105$ kΩ.

Combining the lower and upper cascode output resistances (retaining unrounded intermediate values):

$$
R_{out}=(g_{m9}r_{ds9}r_{ds11})\parallel\left[g_{m7}r_{ds7}(r_{ds2}\parallel r_{ds4})\right]=(102.4\ \mathrm{M\Omega})\parallel(10.31\ \mathrm{M\Omega})=9.37\ \mathrm{M\Omega}\approx9.4\ \mathrm{M\Omega}.
$$

With the output shorted, M1's signal current reaches it through M6 and the M8–M11 mirror, and M2's through M7 (whose source impedance, about $1/g_{m7}\approx2.0\ \mathrm{k\Omega}$, is far below $r_{ds2}\parallel r_{ds4}=105\ \mathrm{k\Omega}$), so the short-circuit transconductance is $g_{m1}$:

$$
A_{vd}=\frac{v_{out}}{v_1-v_2}=g_{m1}R_{out}=(629\ \mu\mathrm S)(9.37\ \mathrm{M\Omega})\approx5.9\times10^3\ \mathrm{V/V},
$$

in phase with $v_{id}$: a rise of $v_1$ lowers the M6 current through the folding node, and the mirror M8–M11 then sinks less from the output. (A full small-signal nodal analysis of the circuit gives $R_{out}=9.63\ \mathrm{M\Omega}$ and $A_{vd}=5.94\times10^3\ \mathrm{V/V}$, agreeing with the hand estimate.)
