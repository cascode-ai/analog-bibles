# Detailed solution - G414

Each output node of the fully differential current-mirror op amp in [Fig. 1] is driven only by a mirrored copy of one input transistor's drain current ($M_6$ for $V_{o1}$, $M_8$ for $V_{o2}$) and loaded by an NMOS current sink ($M_7$ or $M_9$). The two outputs share no signal path except through the input pair's common tail node. We first verify the dc operating region and compute the small-signal parameters, then use differential-mode (DM) and common-mode (CM) half-circuits to find $a_{dm}$, $a_{cm}$, $R_{od}$, and $R_{oc}$, and finally read off all element values of the Thévenin network in [Fig. 2].

### Step 1 — Quiescent operating region, bias currents, and small-signal parameters

At the quiescent point $V_{ic} = 0\ \mathrm{V}$ with $V_{DD} = V_{SS} = 1.65\ \mathrm{V}$, $V_{tn} = -V_{tp} = 0.6\ \mathrm{V}$, $|V_{ov}| = 0.2\ \mathrm{V}$, and $\gamma = 0$ (no body effect, so $g_{mb} = 0$ for every device):

- For the matched NMOS input pair $M_1$–$M_2$, $V_{GS1} = V_{GS2} = V_{tn} + V_{ov1} = 0.6\ \mathrm{V} + 0.2\ \mathrm{V} = 0.8\ \mathrm{V}$, placing the tail node at $V_{S1,2} = V_{ic} - V_{GS1} = -0.8\ \mathrm{V}$. Hence $V_{DS5} = V_{S1,2} - (-V_{SS}) = -0.8\ \mathrm{V} - (-1.65\ \mathrm{V}) = 0.85\ \mathrm{V} > V_{ov5} = 0.2\ \mathrm{V}$, so $M_5$ is in saturation.
- For the diode-connected PMOS loads $M_3$ and $M_4$, $V_{SG3} = V_{SG4} = |V_{tp}| + |V_{ov3}| = 0.8\ \mathrm{V}$, so $V_{D3} = V_{D4} = V_{DD} - 0.8\ \mathrm{V} = +0.85\ \mathrm{V}$. Hence $V_{DS1} = V_{DS2} = 0.85\ \mathrm{V} - (-0.8\ \mathrm{V}) = 1.65\ \mathrm{V} > V_{ov1} = 0.2\ \mathrm{V}$, confirming $M_1$–$M_4$ are in saturation.
- For quiescent outputs biased in the active linear range ($-V_{SS} + V_{ov7} = -1.45\ \mathrm{V} \le V_{o1}, V_{o2} \le V_{DD} - |V_{ov6}| = +1.45\ \mathrm{V}$), the output devices $M_6$–$M_9$ are also in saturation.

By symmetry, $M_1$ and $M_2$ split $I_{D5} = 200\ \mu\mathrm{A}$ equally, so $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 100\ \mu\mathrm{A}$. Because $M_3, M_4, M_6, M_8$ are identical (1:1 mirrors), $|I_{D6}| = |I_{D8}| = 100\ \mu\mathrm{A}$, which $M_7$ and $M_9$ sink at equilibrium ($I_{D7} = I_{D9} = 100\ \mu\mathrm{A}$). Using the square-law relation $g_m = 2|I_D|/|V_{ov}|$ and $r_o = |V_A|/|I_D|$ (with $V_{An} = 10\ \mathrm{V}$ and $|V_{Ap}| = 20\ \mathrm{V}$):

| Device | $|I_D|$ | $g_m$ | $r_o$ |
|---|---|---|---|
| $M_1$, $M_2$ (NMOS) | $100\ \mu\mathrm{A}$ | $1\ \mathrm{mA/V}$ | $100\ \mathrm{k\Omega}$ |
| $M_3$, $M_4$, $M_6$, $M_8$ (PMOS) | $100\ \mu\mathrm{A}$ | $1\ \mathrm{mA/V}$ | $200\ \mathrm{k\Omega}$ |
| $M_7$, $M_9$ (NMOS) | $100\ \mu\mathrm{A}$ | — | $100\ \mathrm{k\Omega}$ |
| $M_5$ (NMOS) | $200\ \mu\mathrm{A}$ | — | $50\ \mathrm{k\Omega}$ ($r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$) |

At each output node, the small-signal resistance to ac ground (with the bias gates $V_{B2}$ at ac ground) is

$$
R = r_{o6}\parallel r_{o7} = r_{o8}\parallel r_{o9} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}.
$$

### Step 2 — Differential-mode gain $a_{dm}$

Apply a pure DM input $v_{i1} = +v_{id}/2$, $v_{i2} = -v_{id}/2$ ($v_{ic} = 0$) with open-circuited outputs ($i_{o1} = i_{o2} = 0$). By circuit symmetry, the common tail node $V_{S1,2}$ is an ac ground.

- **Ideal-mirror hand approximation** (neglecting $r_{o1}$ and $r_{o3}$ at the low-impedance diode nodes):
  $M_1$ draws $i_{d1} = g_{m1}v_{id}/2$ from diode-connected $M_3$ (increasing $I_{SD3}$); $M_8$ mirrors this current 1:1 and pushes $+g_{m1}v_{id}/2$ into $V_{o2}$, raising $v_{o2}$. Symmetrically, $M_2$ draws $-g_{m1}v_{id}/2$ from $M_4$, which $M_6$ mirrors into $V_{o1}$, lowering $v_{o1}$. Multiplying each output current by $R = r_{o6}\parallel r_{o7}$ gives

  $$
  v_{o1} = -g_{m1}\frac{v_{id}}{2}R, \qquad v_{o2} = +g_{m1}\frac{v_{id}}{2}R.
  $$

  Matching to $v_{o1} = a_{dm}v_{id}/2$ and $v_{o2} = -a_{dm}v_{id}/2$ yields

  $$
  a_{dm} = -g_{m1}(r_{o6}\parallel r_{o7}) = -(1\ \mathrm{mA/V})\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = -\frac{200}{3} \approx -66.7.
  $$

- **Exact small-signal calculation** (including finite $r_{o1}$ and $r_{o3}$ at the mirror nodes):
  By KCL at the drain of $M_1$ and $M_3$ (with $v_{s1,2} = 0$), the total small-signal resistance at that node is

  $$
  R_{d3} = r_{o1}\parallel r_{o3}\parallel \frac{1}{g_{m3}} = 100\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega}\parallel 1\ \mathrm{k\Omega} = \frac{200}{203}\ \mathrm{k\Omega} \approx 985.2\ \Omega.
  $$

  Therefore $v_{d3} = -g_{m1}R_{d3}(v_{id}/2)$ and $v_{d4} = +g_{m1}R_{d3}(v_{id}/2)$. Output transistor $M_6$ converts $v_{d4}$ into Norton output current $-g_{m6}v_{d4}$ flowing into $R = r_{o6}\parallel r_{o7}$ (and $M_8$ drives $V_{o2}$ with $-g_{m8}v_{d3}$), so

  $$
  a_{dm} = -g_{m1}g_{m6}\left(r_{o1}\parallel r_{o3}\parallel \frac{1}{g_{m3}}\right)(r_{o6}\parallel r_{o7}) = -(1\ \mathrm{mA/V})(1\ \mathrm{mA/V})\left(\frac{200}{203}\ \mathrm{k\Omega}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = -\frac{40000}{609} \approx -65.7.
  $$

  Equivalently, the diode-node resistance $R_{\mathrm{diode}} = (1/g_{m3})\parallel r_{o3} = 995.0\ \Omega$ diverts $R_{\mathrm{diode}}/(r_{o1} + R_{\mathrm{diode}}) \approx 0.99\%$ of $M_1$'s drain current into $r_{o1}$, and the mirror transfers $\alpha_m = g_{m6}/(g_{m3} + 1/r_{o3}) = 200/201 \approx 0.9950$ of the diode current, reducing $|a_{dm}|$ by $(201/203)(200/201) = 200/203 \approx 0.9852$ from $66.7$ to $65.7$.

### Step 3 — Common-mode gain $a_{cm}$

Apply a pure CM input $v_{i1} = v_{i2} = v_{ic}$ ($v_{id} = 0$) with open-circuited outputs. By symmetry, the circuit splits into two identical CM half-circuits in which the tail resistance $r_{o5}$ splits into two parallel branches of value $r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$, degenerating the sources of $M_1$ and $M_2$ (with $g_{mb1} = 0$ because $\gamma = 0$).

- **Standard hand approximation** (neglecting $r_{o1}$ in the degenerated stage and assuming an ideal 1:1 mirror):
  Each input transistor's degenerated transconductance is

  $$
  G_{m,\mathrm{cm}} \approx \frac{g_{m1}}{1 + g_{m1}r_{o5h}} = \frac{1\ \mathrm{mA/V}}{1 + (1\ \mathrm{mA/V})(100\ \mathrm{k\Omega})} = \frac{1}{101}\ \mathrm{mA/V} \approx 9.90\ \mu\mathrm{A/V}.
  $$

  When $v_{ic}$ rises, both $I_{D1}$ and $I_{D2}$ increase, so $M_3$/$M_4$ pull their gate nodes down and the PMOS mirror outputs $M_6$/$M_8$ push *more* current into $V_{o1}$ and $V_{o2}$; hence both outputs rise ($a_{cm} > 0$):

  $$
  a_{cm} \approx +G_{m,\mathrm{cm}}R = +\left(\frac{1}{101}\ \mathrm{mA/V}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = +\frac{200}{303} \approx +0.660
  $$

  (using the cruder approximation $G_{m,\mathrm{cm}} \approx 1/r_{o5h} = 10\ \mu\mathrm{A/V}$ gives $a_{cm} \approx +0.667$).

- **Exact small-signal calculation** (including finite $r_{o1}$ and $r_{o3}$):
  In the CM half-circuit, $M_1$ has source resistance $r_{o5h}$ and drain load $R_{\mathrm{diode}} = (1/g_{m3})\parallel r_{o3} = 200/201\ \mathrm{k\Omega} \approx 995.0\ \Omega$. From $i_{d1} = g_{m1}(v_{ic} - v_s) + (v_{d3} - v_s)/r_{o1}$ with $v_s = i_{d1}r_{o5h}$ and $v_{d3} = -i_{d1}R_{\mathrm{diode}}$, the exact drain current per volt of $v_{ic}$ is

  $$
  \frac{i_{d1}}{v_{ic}} = \frac{g_{m1}}{1 + g_{m1}r_{o5h} + \dfrac{r_{o5h} + R_{\mathrm{diode}}}{r_{o1}}}
  = \frac{1\ \mathrm{mA/V}}{1 + 100 + \dfrac{100\ \mathrm{k\Omega} + 0.995\ \mathrm{k\Omega}}{100\ \mathrm{k\Omega}}}
  = \frac{1\ \mathrm{mA/V}}{102.01} \approx 9.803\ \mu\mathrm{A/V}.
  $$

  Note that source degeneration raises the impedance looking into $M_1$'s drain to $r_{o1} + r_{o5h} + g_{m1}r_{o1}r_{o5h} = 10.2\ \mathrm{M\Omega} \gg R_{\mathrm{diode}}$, so diode-node loading ($R_{\mathrm{diode}}/r_{o1} \approx 0.01$) changes $i_{d1}/v_{ic}$ by only $0.01\%$; the $\sim 1\%$ reduction from $9.90\ \mu\mathrm{A/V}$ to $9.80\ \mu\mathrm{A/V}$ comes from the finite-$r_{o1}$ degeneration term $r_{o5h}/r_{o1} = 1$. Multiplying by the mirror current transfer factor $\alpha_m = g_{m6}/(g_{m3} + 1/r_{o3}) = 200/201 \approx 0.9950$ gives the exact mirrored CM output transconductance and gain:

  $$
  G_{m,\mathrm{cm}} = \alpha_m\frac{i_{d1}}{v_{ic}} = \left(\frac{200}{201}\right)(9.803\ \mu\mathrm{A/V}) = \frac{25}{2563}\ \mathrm{mA/V} \approx 9.754\ \mu\mathrm{A/V},
  $$

  $$
  a_{cm} = +G_{m,\mathrm{cm}}R = +\left(\frac{25}{2563}\ \mathrm{mA/V}\right)\left(\frac{200}{3}\ \mathrm{k\Omega}\right) = +\frac{5000}{7689} \approx +0.650.
  $$

### Step 4 — Output resistances $R_{od}$ and $R_{oc}$

Set $v_{i1} = v_{i2} = 0$ ($v_{id} = v_{ic} = 0$). Then the gates of $M_6$, $M_7$, $M_8$, and $M_9$ are all fixed at ac ground, and no path feeds back from $V_{o1}$ or $V_{o2}$ to the input or mirror nodes. Thus the two output ports are completely uncoupled:

$$
v_{o1} = R\,i_{o1}, \qquad v_{o2} = R\,i_{o2},
$$

where $R = r_{o6}\parallel r_{o7} = 200/3\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}$. Substituting $i_{o1} = i_{oc} + i_{od}$ and $i_{o2} = i_{oc} - i_{od}$ gives

$$
v_{o1} = R\,i_{od} + R\,i_{oc}, \qquad v_{o2} = -R\,i_{od} + R\,i_{oc}.
$$

Comparing directly with the port-model equations $v_{o1} = (R_{od}/2)i_{od} + R_{oc}i_{oc}$ and $v_{o2} = -(R_{od}/2)i_{od} + R_{oc}i_{oc}$ (equivalently, applying a DM test current $i_{o1} = -i_{o2} = i_{od}$ and a CM test current $i_{o1} = i_{o2} = i_{oc}$):

$$
\frac{R_{od}}{2} = R \implies R_{od} = 2R = \frac{400}{3}\ \mathrm{k\Omega} \approx 133\ \mathrm{k\Omega}, \qquad R_{oc} = R = \frac{200}{3}\ \mathrm{k\Omega} \approx 66.7\ \mathrm{k\Omega}.
$$

As a consistency check, injecting a single-ended test current $i_{o1} = i$, $i_{o2} = 0$ ($i_{od} = i_{oc} = i/2$) into the port model gives

$$
v_{o1} = \left(\frac{R_{od}}{4} + \frac{R_{oc}}{2}\right)i = R\,i, \qquad v_{o2} = \left(\frac{R_{oc}}{2} - \frac{R_{od}}{4}\right)i = 0,
$$

confirming zero cross-coupling between the two outputs.

### Step 5 — Network element values of [Fig. 2]

Checking KCL at the central node of [Fig. 2] confirms that the shunt branch carries $i_{o1} + i_{o2} = 2i_{oc}$, reproducing the defining port equations identically. Evaluating every parameter and element in [Fig. 2]:

| Quantity / [Fig. 2] element | Ideal-mirror / large-$r_{o1}$ value | Exact small-signal value |
|---|---|---|
| $a_{dm}$ | $-66.7$ | $-65.7$ |
| $a_{cm}$ | $+0.660$ ($+0.667$ if $G_{m,\mathrm{cm}} \approx 1/r_{o5h}$) | $+0.650$ |
| $R_{od}$ | $133\ \mathrm{k\Omega}$ ($133.3\ \mathrm{k\Omega}$) | $133\ \mathrm{k\Omega}$ ($133.3\ \mathrm{k\Omega}$) |
| $R_{oc}$ | $66.7\ \mathrm{k\Omega}$ | $66.7\ \mathrm{k\Omega}$ |
| Series resistors $R_{od}/2$ (left and right) | $66.7\ \mathrm{k\Omega}$ each | $66.7\ \mathrm{k\Omega}$ each |
| Series sources $a_{dm}v_{id}/2$ (left and right) | $-33.3\,v_{id}$ each | $-32.8\,v_{id}$ each |
| Shunt resistor $R_{oc}/2 - R_{od}/4$ | $33.3\ \mathrm{k\Omega} - 33.3\ \mathrm{k\Omega} = 0\ \Omega$ | $33.3\ \mathrm{k\Omega} - 33.3\ \mathrm{k\Omega} = 0\ \Omega$ |
| Shunt source $a_{cm}v_{ic}$ | $+0.660\,v_{ic}$ | $+0.650\,v_{ic}$ |

The shunt resistor vanishes identically because the two outputs are uncoupled: each output sees the same resistance $R = 66.7\ \mathrm{k\Omega}$ to ground under both differential-mode and common-mode test currents.
