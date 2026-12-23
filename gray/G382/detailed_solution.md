# Detailed solution - G382

Use the differential-mode (DM) and common-mode (CM) half-circuits enabled by the symmetry of the stage. In each half-circuit, the gate current is set by $C_{gs}$ and $C_{gd}$ multiplied by the voltage across them, which follows from the low-frequency voltage gains (Miller effect). This gives one input capacitance per mode; applying the definitions of $Z_{id}$ and $Z_{ic}$ and converting each impedance expression in the T and π networks into a capacitance gives all element values.

### Step 1 — Small-signal parameters and low-frequency gains

All transistors operate in the active region with $|V_{ov}| = 0.2\ \mathrm{V}$, $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 100\ \mu\mathrm{A}$, and $I_{D5} = 200\ \mu\mathrm{A}$. Using the square-law transconductance $g_m = 2|I_D|/|V_{ov}|$ and output resistance $r_o = |V_A|/|I_D|$ (with body effect ignored):

$$
g_{m1} = \frac{2I_{D1}}{|V_{ov}|} = \frac{2(100\ \mu\mathrm{A})}{0.2\ \mathrm{V}} = 1\ \mathrm{mA/V},\qquad
r_{o1} = \frac{V_{An}}{I_{D1}} = \frac{10\ \mathrm{V}}{100\ \mu\mathrm{A}} = 100\ \mathrm{k\Omega},
$$

$$
r_{o3} = \frac{|V_{Ap}|}{|I_{D3}|} = \frac{20\ \mathrm{V}}{100\ \mu\mathrm{A}} = 200\ \mathrm{k\Omega},\qquad
r_{o5} = \frac{V_{An}}{I_{D5}} = \frac{10\ \mathrm{V}}{200\ \mu\mathrm{A}} = 50\ \mathrm{k\Omega}.
$$

Because $V_{\text{BIAS}}$ and $V_{cmc}$ are constant dc biases, the gates of $M_3$, $M_4$, and $M_5$ are at ac ground. In the CM half-circuit, the tail transistor splits into two parallel halves, giving a half-circuit tail resistance $r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$.

- **DM half-circuit:** the common source node of $M_1$–$M_2$ is at ac ground ($v_s = 0$), and the drain is loaded by $r_{o3}$. The gate-to-drain voltage gain is

$$
a_{dm} = -g_{m1}(r_{o1}\parallel r_{o3}) = -(1\ \mathrm{mA/V})\left(100\ \mathrm{k\Omega}\parallel 200\ \mathrm{k\Omega}\right) = -\frac{200}{3} \approx -66.7 .
$$

- **CM half-circuit:** the gate is at $v_{ic}$, the source returns to ac ground through $r_{o5h}$, and the drain load is $r_{o3}$. At low frequency the gate current is zero, so the drain and source currents are equal: $v_s/r_{o5h} = -v_{oc}/r_{o3}$, giving $v_{oc} = -(r_{o3}/r_{o5h})v_s = -2v_s$ (i.e. $v_s = -v_{oc}/2$). Writing KCL at the source,

$$
\frac{v_s}{r_{o5h}} = g_{m1}(v_{ic} - v_s) + \frac{v_{oc} - v_s}{r_{o1}} = g_{m1}(v_{ic} - v_s) - \frac{3v_s}{r_{o1}},
$$

and multiplying by $r_{o5h} = 100\ \mathrm{k\Omega}$ (using $g_{m1}r_{o5h} = 100$ and $r_{o5h}/r_{o1} = 1$) gives $v_s = 100(v_{ic} - v_s) - 3v_s$, or $104v_s = 100v_{ic}$. Therefore

$$
\frac{v_s}{v_{ic}} = \frac{25}{26} \approx 0.962,\qquad a_{cm} = \frac{v_{oc}}{v_{ic}} = -\frac{25}{13} \approx -1.92 .
$$

(If $r_{o1}$ is neglected in the CM half-circuit, $v_s/v_{ic} = g_{m1}r_{o5h}/(1 + g_{m1}r_{o5h}) = 100/101 \approx 0.990$ and $a_{cm} = -200/101 \approx -1.98$.)

### Step 2 — Input capacitance of each half-circuit

The gate current of $M_1$ is $i_g = sC_{gs}(v_g - v_s) + sC_{gd}(v_g - v_d)$. In DM, $v_s = 0$ and $v_d = a_{dm}v_g$:

$$
C_{idh} = C_{gs} + C_{gd}(1 - a_{dm}) = 180\ \mathrm{fF} + (20\ \mathrm{fF})\left(1 + \frac{200}{3}\right) = \frac{4600}{3}\ \mathrm{fF} \approx 1533\ \mathrm{fF} = 1.53\ \mathrm{pF}.
$$

In CM, the source follows the gate closely, which bootstraps $C_{gs}$, while the drain moves opposite to the gate:

$$
C_{ich} = C_{gs}\left(1 - \frac{25}{26}\right) + C_{gd}\left(1 + \frac{25}{13}\right) = \frac{90}{13}\ \mathrm{fF} + \frac{760}{13}\ \mathrm{fF} = 6.92\ \mathrm{fF} + 58.46\ \mathrm{fF} = 65.4\ \mathrm{fF}.
$$

Neglecting $r_{o1}$ in the CM half-circuit yields $C_{ich} = 180(1/101) + 20(301/101) = 1.78\ \mathrm{fF} + 59.60\ \mathrm{fF} = 61.4\ \mathrm{fF}$.

### Step 3 — $Z_{id}$ and $Z_{ic}$

In DM ($v_{i1} = v_{id}/2$, $v_{i2} = -v_{id}/2$), $i_{i1} = sC_{idh}v_{id}/2$ and $i_{i2} = -i_{i1}$, so $i_{id} = (i_{i1} - i_{i2})/2 = i_{i1}$ and

$$
Z_{id} = \frac{v_{id}}{i_{id}} = \frac{2}{sC_{idh}},
$$

which is a capacitor of $C_{idh}/2 = 2300/3\ \mathrm{fF} \approx 767\ \mathrm{fF} = 0.767\ \mathrm{pF}$ ($\approx 0.77\ \mathrm{pF}$). In CM ($v_{i1} = v_{i2} = v_{ic}$), $i_{i1} = i_{i2} = sC_{ich}v_{ic}$, so $i_{ic} = (i_{i1} + i_{i2})/2 = i_{i1}$ and $Z_{ic} = 1/(sC_{ich})$, a capacitor of $65.4\ \mathrm{fF}$ ($61.4\ \mathrm{fF}$ neglecting $r_{o1}$).

### Step 4 — T-network elements

In [Fig. 2], each series element has impedance $Z_{id}/2 = 1/(sC_{idh})$, i.e. a capacitor of $C_{idh} = 1533\ \mathrm{fF} = 1.53\ \mathrm{pF}$. The center shunt element has impedance

$$
\frac{Z_{ic}}{2} - \frac{Z_{id}}{4} = \frac{1}{s}\left(\frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}\right),
$$

which corresponds to a positive capacitor (since $C_{idh} > C_{ich}$) of

$$
C_{T,\mathrm{shunt}} = \left(\frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}\right)^{-1} = \left(\frac{1}{130.8\ \mathrm{fF}} - \frac{1}{3067\ \mathrm{fF}}\right)^{-1} = 136.6\ \mathrm{fF} \approx 137\ \mathrm{fF}
$$

(or $127.9\ \mathrm{fF} \approx 128\ \mathrm{fF}$ using $C_{ich} = 61.4\ \mathrm{fF}$). As a check, in CM each input sees $C_{idh}$ in series with $C_{T,\mathrm{shunt}}/2 = 68.3\ \mathrm{fF}$, which gives $(1533 \times 68.3)/(1533 + 68.3) = 65.4\ \mathrm{fF} = C_{ich}$.

### Step 5 — π-network elements

In [Fig. 3], each shunt element has impedance $Z_{ic} = 1/(sC_{ich})$, i.e. a capacitor of $65.4\ \mathrm{fF}$ ($61.4\ \mathrm{fF}$ neglecting $r_{o1}$). The bridging element $Z_{id}\parallel(-2Z_{ic})$ has admittance $Y_b = 1/Z_{id} - 1/(2Z_{ic}) = s(C_{idh}/2 - C_{ich}/2)$, i.e. a capacitor of

$$
C_{\pi,\mathrm{bridge}} = \frac{C_{idh}}{2} - \frac{C_{ich}}{2} = 766.7\ \mathrm{fF} - 32.7\ \mathrm{fF} = 734\ \mathrm{fF} = 0.734\ \mathrm{pF}
$$

(or $736\ \mathrm{fF}$ using $C_{ich} = 61.4\ \mathrm{fF}$). As a check, in DM each input sees $C_{\pi,\mathrm{shunt}} + 2C_{\pi,\mathrm{bridge}} = 65.4 + 2(734.0) = 1533\ \mathrm{fF} = C_{idh}$.

| Element | Exact ($r_{o1}$ kept) | With $r_{o1}$ neglected in CM ($C_{ich}\approx 61.4\ \mathrm{fF}$) |
|---|---|---|
| T series, $Z_{id}/2$ | $1.53\ \mathrm{pF}$ each | $1.53\ \mathrm{pF}$ each |
| T shunt, $Z_{ic}/2 - Z_{id}/4$ | $137\ \mathrm{fF}$ | $128\ \mathrm{fF}$ |
| π shunt, $Z_{ic}$ | $65.4\ \mathrm{fF}$ each | $61.4\ \mathrm{fF}$ each |
| π bridge, $Z_{id}\parallel(-2Z_{ic})$ | $734\ \mathrm{fF}$ | $736\ \mathrm{fF}$ |

The DM input capacitance is large because the Miller effect multiplies $C_{gd}$ by $1 + 66.7$, whereas in CM the tail degeneration keeps the gain small and nearly cancels $C_{gs}$ via source bootstrapping.
