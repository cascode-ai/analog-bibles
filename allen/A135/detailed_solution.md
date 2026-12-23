# Detailed solution - A135

All transistors are given to be in saturation. At $v_{ID} = 0$, the tail current $I_{SS}$ splits equally between M1 and M2, so each of M1–M4 carries $I_D = I_{SS}/2 = 50\ \mu\mathrm{A}$. Because DC drain–source voltages are not specified, we use the standard first-order small-signal parameters $g_m \approx \sqrt{2K'(W/L)I_D}$ and $g_{ds} \approx \lambda I_D$ (neglecting the small $1 + \lambda V_{DS}$ factor); all channel lengths are $1\ \mu\mathrm{m}$, so the given $\lambda_N$ and $\lambda_P$ apply directly to every device. A differential input steers current between M1 and M2, and the mirror M3–M4 reflects M1's current change to the output node where it adds to M2's opposite-sign change. The voltage gain is $A_v = g_{md}R_{out}$.

### Step 1 — Differential transconductance

Take $v_{ID} = v_{G1} - v_{G2}$. Under the first-order ideal-mirror approximation (neglecting $r_{ds1}, r_{ds2}$ in the short-circuit transconductance, so the common-source node of M1–M2 is at virtual ac ground for a differential input), each input device sees $\pm v_{ID}/2$:

$$
i_{d1} = \frac{g_{m1}v_{ID}}{2},\qquad i_{d2} = -\frac{g_{m2}v_{ID}}{2}.
$$

With an ideal current mirror, $i_{d4} = i_{d3} = i_{d1}$. From [Fig. 1], $i_{OUT} = i_{D4} - i_{D2}$, so with the output shorted to ac ground ($v_{out} = 0$),

$$
i_{out} = i_{d4} - i_{d2} = i_{d1} - i_{d2} = g_{m1}v_{ID},\qquad g_{md} = g_{m1} = g_{m2}.
$$

Since each input transistor carries $I_{D1} = I_{D2} = I_{SS}/2$,

$$
g_{md} = \sqrt{2K'_N\frac{W_1}{L_1}\frac{I_{SS}}{2}} = \sqrt{K'_N I_{SS}\frac{W_1}{L_1}}.
$$

### Step 2 — Output resistance

With the inputs grounded ($v_{g1} = v_{g2} = 0$) and an ideal tail current source ($r_{ds5} \to \infty$), apply a small-signal test voltage $v_t$ at the output node. Current flows to ac ground through $r_{ds4}$ ($g_{ds4}v_t$) and also enters M2's drain ($i_{d2}$).

Because diode-connected M3 holds M1's drain close to ac ground, M1 presents a source impedance of approximately $1/g_{m1}$ at the common-source node, degenerating M2. The current $g_{ds2}(v_t - v_s)$ raises the common-source voltage slightly to $v_s \approx \frac{g_{ds2}}{2g_{m1}}v_t \ll v_t$ (so nearly the entire $v_t$ drops across $r_{ds2}$), which induces an opposing controlled-source current $-g_{m2}v_s \approx -\frac{1}{2}g_{ds2}v_t$ inside M2. Equivalently, M2's degenerated drain resistance is

$$
R_{d2} \approx r_{ds2} + (1 + g_{m2}r_{ds2})\frac{1}{g_{m1}} \approx 2r_{ds2} \quad (g_{m1} = g_{m2},\ g_{m2}r_{ds2} \gg 1),
$$

so the net current entering M2 is halved to $i_{d2} \approx \frac{1}{2}g_{ds2}v_t$. Since the tail current is fixed, this current must return up through M1 ($i_{d1} = -i_{d2}$) into M3 and is mirrored by M4 to sink another $\approx \frac{1}{2}g_{ds2}v_t$ from the output node, doubling M2's contribution back to $g_{ds2}v_t$. Adding $g_{ds4}v_t$ through $r_{ds4}$, the first-order output conductance is the sum of the drain conductances of M2 and M4, each at $I_{SS}/2 = 50\ \mu\mathrm{A}$:

$$
G_{out} \approx g_{ds2} + g_{ds4} = (\lambda_N + \lambda_P)\frac{I_{SS}}{2} = (0.04 + 0.05)\ \mathrm{V^{-1}} \cdot (50\ \mu\mathrm{A}) = 4.5\ \mu\mathrm{S},
$$

$$
R_{out} = \frac{1}{g_{ds2} + g_{ds4}} \approx 222.2\ \mathrm{k\Omega} \approx 222\ \mathrm{k\Omega}.
$$

This is identical in both cases: to first order the load $W/L$ does not enter, because $g_{ds}$ depends only on $\lambda$ and $I_D$ (with all $L = 1\ \mu\mathrm{m}$).

### Step 3 — Both cases

Using $A_v = v_{out}/v_{ID} = g_{md}R_{out} = g_{md}/(g_{ds2} + g_{ds4})$ and keeping unrounded intermediate values:

- For $W_1/L_1 = W_2/L_2 = 1$:

$$
g_{md} = \sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(1)} \approx 104.88\ \mu\mathrm{S} \approx 104.9\ \mu\mathrm{S},
$$

$$
A_v = \frac{104.88\ \mu\mathrm{S}}{4.5\ \mu\mathrm{S}} \approx 23.31 \approx 23.3\ \mathrm{V/V}.
$$

- For $W_1/L_1 = W_2/L_2 = 10$:

$$
g_{md} = \sqrt{(110\ \mu\mathrm{A/V^2})(100\ \mu\mathrm{A})(10)} \approx 331.66\ \mu\mathrm{S} \approx 331.7\ \mu\mathrm{S},
$$

$$
A_v = \frac{331.66\ \mu\mathrm{S}}{4.5\ \mu\mathrm{S}} \approx 73.70 \approx 73.7\ \mathrm{V/V}.
$$

| $W_1/L_1 = W_2/L_2$ | $W_3/L_3 = W_4/L_4$ | $g_{md}$ | $R_{out}$ | $A_v$ |
|---|---|---|---|---|
| 1 | 1 | $104.9\ \mu\mathrm{S}$ | $222\ \mathrm{k\Omega}$ | $23.3\ \mathrm{V/V}$ |
| 10 | 1 | $331.7\ \mu\mathrm{S}$ | $222\ \mathrm{k\Omega}$ | $73.7\ \mathrm{V/V}$ |

Increasing the input $W/L$ tenfold raises $g_{md}$, and hence $A_v$, by $\sqrt{10}$.

### Step 4 — Exact small-signal check (finite mirror loading)

When $r_{ds1}$–$r_{ds4}$ are retained simultaneously with an ideal tail source ($g_{ds5} = 0$), the circuit is slightly asymmetric because M1's drain voltage $v_x$ is nonzero while M2's drain is shorted (for $g_{md}$) or driven (for $R_{out}$), so the common-source node is no longer strictly at ac ground. Solving KCL at the common-source node $v_s$, the mirror diode node $v_x$, and the output node yields:

$$
g_{md,\mathrm{exact}} = g_{m1}\frac{2g_{m3} + g_{ds3}}{2g_{m3} + 2g_{ds3} + g_{ds1}}, \qquad
G_{out,\mathrm{exact}} = (g_{ds2} + g_{ds4})\frac{2(g_{m3} + g_{ds3})}{2g_{m3} + 2g_{ds3} + g_{ds1}}.
$$

Notice that the $g_{ds1}$ denominator cancels identically in $A_v = g_{md}/G_{out}$:

$$
A_{v,\mathrm{exact}} = \frac{g_{m1}}{g_{ds2} + g_{ds4}}\cdot\frac{2g_{m3} + g_{ds3}}{2(g_{m3} + g_{ds3})}
= \frac{g_{m1}}{g_{ds2} + g_{ds4}}\left(1 - \frac{g_{ds3}}{2(g_{m3} + g_{ds3})}\right).
$$

With $g_{m3} = g_{m4} = \sqrt{2(50\ \mu\mathrm{A/V^2})(50\ \mu\mathrm{A})} \approx 70.71\ \mu\mathrm{S}$, $g_{ds1} = g_{ds2} = 2.0\ \mu\mathrm{S}$, and $g_{ds3} = g_{ds4} = 2.5\ \mu\mathrm{S}$:

- $g_{md,\mathrm{exact}} / g_{m1} \approx 0.9697$ ($-3.0\%$), giving $g_{md} \approx 101.7\ \mu\mathrm{S}$ ($W_1/L_1 = 1$) and $321.6\ \mu\mathrm{S}$ ($W_1/L_1 = 10$).
- $G_{out,\mathrm{exact}} \approx 4.44\ \mu\mathrm{S}$, so $R_{out,\mathrm{exact}} \approx 225.3\ \mathrm{k\Omega}$ ($+1.4\%$ above $222.2\ \mathrm{k\Omega}$).
- $A_{v,\mathrm{exact}} / A_{v,\mathrm{ideal}} \approx 0.9829$ ($-1.7\%$), giving $A_v \approx 22.9\ \mathrm{V/V}$ ($W_1/L_1 = 1$) and $72.4\ \mathrm{V/V}$ ($W_1/L_1 = 10$).

Including finite tail conductance $g_{ds5} = \lambda_N I_{SS} = 4.0\ \mu\mathrm{S}$ for M5 changes $g_{md}$, $R_{out}$, and $A_v$ by less than $0.03\%$. (By contrast, applying an approximate finite mirror factor $g_{m3}/(g_{m3}+g_{ds3}+g_{ds1}) \approx 0.940$ to $g_{md}$ alone while keeping $R_{out} \approx 222.2\ \mathrm{k\Omega}$ gives $g_{md} \approx 101.7 / 321.7\ \mu\mathrm{S}$ and $A_v \approx 22.6 / 71.5\ \mathrm{V/V}$, slightly underestimating $A_v$ because it omits the $+1.4\%$ rise in $R_{out}$.)
