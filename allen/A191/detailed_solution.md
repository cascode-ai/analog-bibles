# Detailed solution - A191

M1 and M2 share one gate–source voltage, so in saturation their currents scale with $W/L$; that sets the design. The small-signal resistances follow from the diode connection at the input and from $r_{ds2}$ at the output. For the large-signal gain, keep the $(1+\lambda v_{DS})$ factor, verify that both transistors remain in saturation, and notice that M1's drain voltage moves with the signal while M2's is held fixed.

### Step 1 — Design of $W_2/L_2$

The signal current $i_{in}$ enters the M1 node, where the ideal dc source $I_1$ is fixed, so $i_{D1}=I_1+i_{in}$; likewise $i_{out}$ enters the M2 drain node, so $i_{D2}=I_2+i_{out}$ and $i_{out}$ is the change of $i_{D2}$ around $I_2$. With both transistors in saturation, equal $v_{GS}$, and channel-length modulation ($\lambda$) neglected,

$$
\frac{i_{D2}}{i_{D1}}=\frac{W_2/L_2}{W_1/L_1}=10
\quad\Rightarrow\quad
\frac{W_2}{L_2}=10
$$

(for example, $10\ \mu\mathrm{m}/1\ \mu\mathrm{m}$).

### Step 2 — Input and output resistances

In the small-signal equivalent circuit, the ideal dc current sources $I_1$ and $I_2$ are open circuits. The input looks into the diode-connected M1, whose small-signal resistance is $R_{in}=1/(g_{m1}+g_{ds1})\approx1/g_{m1}$. At $I_{D1}=I_1=100\ \mu\mathrm{A}$, using the standard square-law expressions $g_m=\sqrt{2K'_N(W/L)I_D}$ and $g_{ds}\approx\lambda I_D$:

$$
g_{m1}=\sqrt{2(110\ \mu\mathrm{A/V^2})(1)(100\ \mu\mathrm{A})}=148.3\ \mu\mathrm{S},\qquad
R_{in}\approx\frac{1}{g_{m1}}=6.74\ \mathrm{k\Omega}
$$

($6.56\ \mathrm{k\Omega}$ when $g_{ds1}\approx\lambda I_{D1}=4.00\ \mu\mathrm{S}$ is included in parallel). At the output, with the input signal current $i_{in}=0$ (open-circuited), no small-signal current enters M1, so $v_{gs1}=v_{gs2}=0$ and $g_{m2}v_{gs2}=0$. Looking into the drain of M2 at $I_{D2}=10I_1=1\ \mathrm{mA}$ gives

$$
R_{out}=r_{ds2}\approx\frac{1}{\lambda I_{D2}}=\frac{1}{(0.04\ \mathrm{V^{-1}})(1\ \mathrm{mA})}=25\ \mathrm{k\Omega}.
$$

Note: if one instead differentiates the full CLM equation $i_D=\frac{K'_N W}{2L}(v_{GS}-V_T)^2(1+\lambda v_{DS})$ directly at the quiescent point $V_{GS1}=V_{DS1}=V_{DS2}=1.998\ \mathrm{V}$ from Step 3, then $g_{m1}=2I_{D1}/(V_{GS1}-V_T)=154.1\ \mu\mathrm{S}$, $g_{ds1}=\lambda I_{D1}/(1+\lambda V_{DS1})=3.70\ \mu\mathrm{S}$, $R_{in}=1/(g_{m1}+g_{ds1})=6.34\ \mathrm{k\Omega}$ (or $1/g_{m1}=6.49\ \mathrm{k\Omega}$), and $R_{out}=(1+\lambda V_{DS2})/(\lambda I_{D2})=27.0\ \mathrm{k\Omega}$.

### Step 3 — Quiescent point with channel-length modulation

Because M1 is diode-connected ($V_{DS1}=V_{GS1}>V_{GS1}-V_T$ for $V_T=0.7\ \mathrm{V}>0$), it is guaranteed to be in saturation whenever $V_{GS1}>V_T$. With $\beta_1/2=K'_N(W_1/L_1)/2=55\ \mu\mathrm{A/V^2}$, M1 at $I_{D1}=100\ \mu\mathrm{A}$ satisfies

$$
(55\ \mu\mathrm{A/V^2})(V_{GS1}-0.7)^2(1+0.04V_{GS1})=100\ \mu\mathrm{A}
\quad\Rightarrow\quad V_{GS1}=1.9976\ \mathrm{V}\approx2.00\ \mathrm{V}.
$$

The output is held at this dc voltage, so $V_{DS2}=V_{DS1}=1.9976\ \mathrm{V}>V_{GS2}-V_T=1.298\ \mathrm{V}$. Thus M2 is also in saturation, the two $(1+\lambda v_{DS})$ factors are equal, and M2 carries exactly $I_{D2}=10\times100\ \mu\mathrm{A}=1\ \mathrm{mA}=I_2$ ($i_{out}=0$).

### Step 4 — Actual gain for $i_{in}=50\ \mu\mathrm{A}$

With $i_{in}=+50\ \mu\mathrm{A}$, M1 carries $i_{D1}=150\ \mu\mathrm{A}$. Its diode voltage, and therefore its own $(1+\lambda V_{DS1})$ factor, rises; solving the same saturation equation gives

$$
(55\ \mu\mathrm{A/V^2})(V_{GS1}-0.7)^2(1+0.04V_{GS1})=150\ \mu\mathrm{A}
\quad\Rightarrow\quad V_{GS1}=V_{DS1}=2.2809\ \mathrm{V}\approx2.28\ \mathrm{V}.
$$

Check that M2 remains in saturation at its fixed drain voltage $V_{DS2}=1.9976\ \mathrm{V}$:

$$
V_{GS2}-V_T=2.2809\ \mathrm{V}-0.7\ \mathrm{V}=1.581\ \mathrm{V}<V_{DS2}=1.998\ \mathrm{V},
$$

so M2 stays in saturation with a margin of $0.42\ \mathrm{V}$. Since M1 and M2 share the same $v_{GS}$, M2's drain current can be evaluated directly (retaining unrounded intermediate values) or equivalently from the $(1+\lambda v_{DS})$ ratio:

$$
i_{D2}=10(55\ \mu\mathrm{A/V^2})(2.2809-0.7)^2\left[1+0.04(1.9976)\right]
=10\,i_{D1}\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}=1.4844\ \mathrm{mA}.
$$

Therefore the actual current gain is

$$
A_i=\frac{i_{out}}{i_{in}}=\frac{\Delta i_{D2}}{\Delta i_{D1}}=\frac{1.4844\ \mathrm{mA}-1\ \mathrm{mA}}{50\ \mu\mathrm{A}}=\frac{484.4\ \mu\mathrm{A}}{50\ \mu\mathrm{A}}=9.69.
$$

The gain falls below 10 because part of M1's current increase is absorbed by its growing $(1+\lambda V_{DS1})$ factor, which M2, with fixed $V_{DS2}$, does not share. In the small-signal limit around $i_{in}=0$, $A_{i,\mathrm{ss}}=g_{m2}/(g_{m1}+g_{ds1})=9.77$ using the CLM-consistent quiescent derivatives ($g_{m1}=154.1\ \mu\mathrm{S}$, $g_{m2}=10g_{m1}$, $g_{ds1}=3.70\ \mu\mathrm{S}$; the Step 2 approximation gives $9.74$). For $i_{in}=-50\ \mu\mathrm{A}$ ($i_{D1}=50\ \mu\mathrm{A}$, $V_{GS1}=1.6239\ \mathrm{V}$, $i_{D2}=0.5070\ \mathrm{mA}$), the large-signal gain is $9.86$. Without channel-length modulation the gain would be exactly 10. The actual gain at $i_{in}=50\ \mu\mathrm{A}$ is therefore about 9.7.
