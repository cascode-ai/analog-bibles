# Detailed solution - G384

Because the amplifier in [Fig. 1] is fully symmetric (with $M_3, M_4$ biased by constant $V_{\mathrm{BIAS}}$ and $M_5$ biased by a constant dc gate voltage with no CMFB), we decompose the input into differential-mode (DM) and common-mode (CM) half-circuits. In each half-circuit, the low-frequency voltage gains determine the voltages across $C_{gs}$ and $C_{gd}$ (Miller effect), giving the low-frequency input capacitances $C_{idh}$ and $C_{ich}$. We then convert $C_{idh}$ and $C_{ich}$ into $Z_{id}$ and $Z_{ic}$, and finally into the T- and π-network element values.

### Step 1 — Small-signal parameters and low-frequency gains

All transistors are in the active region (square-law model, ignoring body effect), with $g_m = 2|I_D|/|V_{ov}|$ and $r_o = |V_A|/|I_D|$. For $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 50\ \mu\text{A}$, $I_{D5} = 100\ \mu\text{A}$, $|V_{ov}| = 0.1\ \text{V}$, $V_{An} = 10\ \text{V}$, and $|V_{Ap}| = 20\ \text{V}$:

$$
g_{m1} = \frac{2I_{D1}}{|V_{ov}|} = \frac{2(50\ \mu\text{A})}{0.1\ \text{V}} = 1\ \text{mA/V},
$$

$$
r_{o1} = \frac{V_{An}}{I_{D1}} = 200\ \text{k}\Omega, \qquad r_{o3} = \frac{|V_{Ap}|}{|I_{D3}|} = 400\ \text{k}\Omega, \qquad r_{o5} = \frac{V_{An}}{I_{D5}} = 100\ \text{k}\Omega.
$$

Because $M_3$ and $M_4$ have their gates tied to constant $V_{\mathrm{BIAS}}$ (ac ground), each acts as a load resistance $r_{o3} = 400\ \text{k}\Omega$ to ac ground in both half-circuits.

- **DM half-circuit:** By odd-mode symmetry ($v_{i1} = -v_{i2} = v_{id}/2$), the shared source node of $M_1$ and $M_2$ is at ac ground ($v_s = 0$). Hence the low-frequency DM half-circuit gain is

$$
a_{dm} = \frac{v_{o1}}{v_{i1}} = -g_{m1}(r_{o1} \parallel r_{o3}) = -(1\ \text{mA/V})(200\ \text{k}\Omega \parallel 400\ \text{k}\Omega) = -\frac{400}{3} \approx -133.3.
$$

- **CM half-circuit (exact, including $r_{o1}$):** By even-mode symmetry ($v_{i1} = v_{i2} = v_{ic}$), both $M_1$ and $M_2$ drive equal currents into $r_{o5}$, so the tail resistance splits into $r_{o5h} = 2r_{o5} = 200\ \text{k}\Omega$ in each half-circuit ($M_5$'s gate is at ac ground). At low frequency (zero gate current), the drain and source currents of $M_1$ are equal:

$$
i_{d1} = -\frac{v_{oc}}{r_{o3}} = \frac{v_s}{r_{o5h}} \implies v_{oc} = -\frac{r_{o3}}{r_{o5h}} v_s = -2v_s.
$$

Writing the small-signal drain current $i_{d1} = g_{m1}(v_{ic} - v_s) + (v_{oc} - v_s)/r_{o1} = v_s/r_{o5h}$ and substituting $v_{oc} = -2v_s$ gives

$$
g_{m1}v_{ic} = v_s\left(g_{m1} + \frac{1}{r_{o5h}} + \frac{1 + r_{o3}/r_{o5h}}{r_{o1}}\right) = v_s\left(g_{m1} + \frac{1}{r_{o5h}} + \frac{3}{r_{o1}}\right),
$$

so

$$
\frac{v_s}{v_{ic}} = \frac{1\ \text{mS}}{1\ \text{mS} + 5\ \mu\text{S} + 15\ \mu\text{S}} = \frac{50}{51} \approx 0.9804, \qquad a_{cm} = \frac{v_{oc}}{v_{ic}} = -2\frac{v_s}{v_{ic}} = -\frac{100}{51} \approx -1.961.
$$

- **Standard textbook CM approximation:** Neglecting $r_{o1}$ in the source-follower gain gives $v_s/v_{ic} \approx g_{m1}r_{o5h}/(1 + g_{m1}r_{o5h}) = 200/201 \approx 0.9950$. Looking down into the degenerated drain of $M_1$, $R_{o(\mathrm{down})} = r_{o1} + r_{o5h} + g_{m1}r_{o1}r_{o5h} = 40.4\ \text{M}\Omega$, so $R_{o(\mathrm{down})} \parallel r_{o3} = 396.1\ \text{k}\Omega$, and with $G_{m,\mathrm{cm}} \approx 1/r_{o5h}$ the drain gain is $a_{cm} \approx -(R_{o(\mathrm{down})} \parallel r_{o3})/r_{o5h} = -(396.1\ \text{k}\Omega)/(200\ \text{k}\Omega) \approx -1.980$.

### Step 2 — Half-circuit input capacitances

In either half-circuit, the gate current is $i_g = sC_{gs}(v_g - v_s) + sC_{gd}(v_g - v_d)$. Using the dc gains $v_s/v_g$ and $v_d/v_g$ gives the exact $s \to 0$ low-frequency input capacitance.

In DM ($v_s = 0$, $v_d = a_{dm}v_g$):

$$
C_{idh} = C_{gs} + C_{gd}(1 - a_{dm}) = 180\ \text{fF} + (20\ \text{fF})\left(1 + \frac{400}{3}\right) = \frac{8600}{3}\ \text{fF} \approx 2867\ \text{fF} \approx 2.87\ \text{pF}.
$$

In CM, the source follows the gate (bootstrapping $C_{gs}$) while the drain moves opposite to the gate. Using the exact CM gains ($1 - v_s/v_{ic} = 1/51$, $1 - a_{cm} = 151/51$):

$$
C_{ich} = C_{gs}\left(1 - \frac{v_s}{v_{ic}}\right) + C_{gd}(1 - a_{cm}) = (180\ \text{fF})\left(\frac{1}{51}\right) + (20\ \text{fF})\left(\frac{151}{51}\right) = 3.53\ \text{fF} + 59.22\ \text{fF} = \frac{3200}{51}\ \text{fF} \approx 62.7\ \text{fF}.
$$

Under the textbook CM approximation ($v_s/v_{ic} \approx 200/201$, $a_{cm} \approx -1.980$):

$$
C_{ich} \approx \frac{C_{gs}}{1 + g_{m1}r_{o5h}} + C_{gd}(1 - a_{cm}) = \frac{180\ \text{fF}}{201} + (20\ \text{fF})(2.980) = 0.90\ \text{fF} + 59.61\ \text{fF} = 60.5\ \text{fF}.
$$

Retaining $r_{o1}$ increases the $C_{gs}$ term from $0.90\ \text{fF}$ to $3.53\ \text{fF}$ (because $v_{oc} - v_s = -3v_s$ triples the current drawn through $r_{o1}$), while $C_{ich}$ remains dominated by the $C_{gd}$ Miller term ($\approx 59\text{–}60\ \text{fF}$).

### Step 3 — Input impedances $Z_{id}$ and $Z_{ic}$

- **Differential mode** ($v_{i1} = -v_{i2} = v_{id}/2$, $i_{i1} = -i_{i2} = i_{id}$):

$$
i_{id} = i_{i1} = sC_{idh}\frac{v_{id}}{2} \implies Z_{id} = \frac{v_{id}}{i_{id}} = \frac{2}{sC_{idh}} = \frac{1}{s(C_{idh}/2)},
$$

so $Z_{id}$ is a capacitor of $C_{id} = C_{idh}/2 = 4300/3\ \text{fF} \approx 1433\ \text{fF} \approx 1.43\ \text{pF}$.

- **Common mode** ($v_{i1} = v_{i2} = v_{ic}$, $i_{i1} = i_{i2} = i_{ic}$):

$$
i_{ic} = i_{i1} = sC_{ich}v_{ic} \implies Z_{ic} = \frac{v_{ic}}{i_{ic}} = \frac{1}{sC_{ich}},
$$

so $Z_{ic}$ is a capacitor of $C_{ic} = C_{ich} = 62.7\ \text{fF}$ (exact; $60.5\ \text{fF}$ under the textbook approximation).

### Step 4 — T-network elements ([Fig. 2])

Each series element has impedance

$$
Z_{\mathrm{T,ser}} = \frac{Z_{id}}{2} = \frac{1}{sC_{idh}},
$$

which is a capacitor of $C_{\mathrm{T,ser}} = C_{idh} = 2.87\ \text{pF}$ ($2867\ \text{fF}$).

The shunt element to ground has impedance

$$
Z_{\mathrm{T,sh}} = \frac{Z_{ic}}{2} - \frac{Z_{id}}{4} = \frac{1}{2sC_{ich}} - \frac{1}{2sC_{idh}} = \frac{1}{sC_{\mathrm{T,sh}}},
$$

so its capacitance $C_{\mathrm{T,sh}}$ satisfies

$$
\frac{1}{C_{\mathrm{T,sh}}} = \frac{1}{2C_{ich}} - \frac{1}{2C_{idh}}.
$$

- Exact ($2C_{ich} = 125.5\ \text{fF}$, $2C_{idh} = 5733\ \text{fF}$): $C_{\mathrm{T,sh}} = 128.3\ \text{fF} \approx 128\ \text{fF}$.
- Textbook approximation ($2C_{ich} = 121.0\ \text{fF}$): $C_{\mathrm{T,sh}} = 123.6\ \text{fF} \approx 124\ \text{fF}$.

### Step 5 — π-network elements ([Fig. 3])

Each shunt element to ground is $Z_{ic} = 1/(sC_{ich})$, i.e., a capacitor of $C_{\pi,\mathrm{sh}} = C_{ich} = 62.7\ \text{fF}$ (exact; $60.5\ \text{fF}$ approx.).

The bridging element $Z_{\pi,\mathrm{br}} = Z_{id} \parallel (-2Z_{ic})$ has admittance

$$
Y_{\pi,\mathrm{br}} = \frac{1}{Z_{id}} - \frac{1}{2Z_{ic}} = s\frac{C_{idh}}{2} - s\frac{C_{ich}}{2} = s\frac{C_{idh} - C_{ich}}{2},
$$

so it is a capacitor of value

$$
C_{\pi,\mathrm{br}} = \frac{C_{idh} - C_{ich}}{2} = 1433.3\ \text{fF} - 31.4\ \text{fF} = 1402.0\ \text{fF} \approx 1.40\ \text{pF}
$$

(and $1433.3\ \text{fF} - 30.3\ \text{fF} = 1403.1\ \text{fF} \approx 1.40\ \text{pF}$ with $C_{ich} = 60.5\ \text{fF}$).

| Element | Exact (with $r_{o1}$ in CM) | Textbook CM approx. |
|---|---|---|
| T series, $Z_{id}/2$ (each) | $2.87\ \text{pF}$ | $2.87\ \text{pF}$ |
| T shunt, $Z_{ic}/2 - Z_{id}/4$ | $128\ \text{fF}$ | $124\ \text{fF}$ |
| π shunt, $Z_{ic}$ (each) | $62.7\ \text{fF}$ | $60.5\ \text{fF}$ |
| π bridge, $Z_{id} \parallel (-2Z_{ic})$ | $1.40\ \text{pF}$ | $1.40\ \text{pF}$ |

Sanity check: because strong DM Miller multiplication and CM source-follower bootstrapping make $C_{idh}$ more than $45\times$ larger than $C_{ich}$, the T-network shunt capacitance is slightly above $2C_{ich}$ (so that $2C_{idh}$ in series with $C_{\mathrm{T,sh}}$ equals $2C_{ich}$ in CM), while the π-network bridging capacitance is slightly below $C_{idh}/2$ (so that $2C_{\pi,\mathrm{br}} + C_{\pi,\mathrm{sh}} = C_{idh}$ in DM).
