# Detailed solution - G327

During slewing the input differential pair is completely steered to one side, so the op amp acts nonlinearly as a constant-current source delivering $I_o = \pm I_{\text{TAIL}}$ independent of the differential input voltage (as long as the input overdrive stays large enough to keep one input transistor off and the active devices remain in saturation). Because negative feedback cannot hold the inverting input fixed during slewing, the virtual ground is lost and the inverting input floats on the capacitive network. The output slew rate is therefore the slewing current $I_{\text{TAIL}}$ divided by the total effective capacitance driven by the output node, including the series path through $C_I$ into the floating inverting input node.

### Step 1 — Output current while slewing

In the single-ended telescopic-cascode op amp of [Fig. 1], $M_1$–$M_2$ form the NMOS input pair with tail current $I_{\text{TAIL}} = 0.2\ \mathrm{mA}$, $M_{1A}$–$M_{2A}$ are NMOS cascode devices, and $M_3$–$M_{3A}$–$M_4$–$M_{4A}$ form a matched 1:1 PMOS cascode current-mirror load.

- **Positive slewing (`in+` $\gg$ `in−`)**: $M_2$ (and hence $M_{2A}$) cuts off ($I_{d2A} = 0$), and $M_1$–$M_{1A}$ carry the entire $I_{\text{TAIL}}$ through $M_{3A}$–$M_3$. The 1:1 PMOS cascode mirror replicates this current in $M_4$–$M_{4A}$, so the output **sources** $I_o = +I_{\text{TAIL}} = +0.2\ \mathrm{mA}$ into the load network.
- **Negative slewing (`in−` $\gg$ `in+`)**: $M_1$ (and hence $M_{1A}$) cuts off, turning off the PMOS mirror ($I_{d4A} = 0$), while $M_2$–$M_{2A}$ carry the entire $I_{\text{TAIL}}$. The output therefore **sinks** $I_o = -I_{\text{TAIL}} = -0.2\ \mathrm{mA}$ directly through $M_{2A}$–$M_2$.

Assuming all active devices remain in saturation over the slewing range, the output current magnitude is symmetric: $|I_o| = I_{\text{TAIL}} = 0.2\ \mathrm{mA}$.

### Step 2 — Effective capacitance seen at the output

In [Fig. 2], the noninverting input (`+`) and the left plate of $C_S$ are grounded, while $C_{ip}$ explicitly models the total input parasitic capacitance between the inverting input (`−`, voltage $V_-$) and ground. With the ideal MOSFET gate drawing zero current beyond $C_{ip}$, KCL at the floating inverting-input node $V_-$ gives

$$
(C_S + C_{ip})\frac{dV_-}{dt} + C_I\frac{d(V_- - V_o)}{dt} = 0
\implies
\frac{dV_-}{dt} = \frac{C_I}{C_I + C_S + C_{ip}}\,\frac{dV_o}{dt}.
$$

Thus the inverting input tracks the output through the capacitive divider with ratio

$$
\beta = \frac{C_I}{C_I + C_S + C_{ip}} = \frac{4\ \mathrm{pF}}{4\ \mathrm{pF} + 0.4\ \mathrm{pF} + 0.1\ \mathrm{pF}} = \frac{4}{4.5} = \frac{8}{9} \approx 0.889.
$$

Next, KCL at the output node $V_o$ gives

$$
I_o = C_L\frac{dV_o}{dt} + C_I\frac{d(V_o - V_-)}{dt}
= \left[C_L + C_I\left(1 - \frac{C_I}{C_I + C_S + C_{ip}}\right)\right]\frac{dV_o}{dt}
= \left[C_L + \frac{C_I(C_S + C_{ip})}{C_I + C_S + C_{ip}}\right]\frac{dV_o}{dt}.
$$

Physically, because nothing clamps $V_-$ during slewing, $C_I$ is simply in series with $(C_S + C_{ip})$ to ground, in parallel with $C_L$. Substituting the given values:

$$
C_{\text{eff}} = C_L + \frac{C_I\,(C_S + C_{ip})}{C_I + C_S + C_{ip}}
= 1.5\ \mathrm{pF} + \frac{(4\ \mathrm{pF})(0.4\ \mathrm{pF} + 0.1\ \mathrm{pF})}{4\ \mathrm{pF} + 0.4\ \mathrm{pF} + 0.1\ \mathrm{pF}}
= 1.5\ \mathrm{pF} + \frac{2.0}{4.5}\ \mathrm{pF}
= 1.5\ \mathrm{pF} + \frac{4}{9}\ \mathrm{pF}
= \frac{35}{18}\ \mathrm{pF} \approx 1.944\ \mathrm{pF}.
$$

### Step 3 — Output slew rate and sanity check

Using the unrounded effective load capacitance $C_{\text{eff}} = \frac{35}{18}\ \mathrm{pF} \approx 1.9444\ \mathrm{pF}$, the output slew rate (for both rising and falling transitions) is

$$
\mathrm{SR} = \left|\frac{dV_o}{dt}\right| = \frac{I_{\text{TAIL}}}{C_{\text{eff}}}
= \frac{0.2\ \mathrm{mA}}{(35/18)\ \mathrm{pF}}
= \frac{720}{7}\ \mathrm{V/\mu s}
\approx 102.9\ \mathrm{V/\mu s}
\approx 103\ \mathrm{V/\mu s} \quad (1.03\times 10^8\ \mathrm{V/s}).
$$

Sanity check against two limiting cases:

- It is lower than $I_{\text{TAIL}}/C_L = 0.2\ \mathrm{mA}/1.5\ \mathrm{pF} \approx 133\ \mathrm{V/\mu s}$, because the feedback network adds $\frac{4}{9}\ \mathrm{pF} \approx 0.444\ \mathrm{pF}$ of series capacitive loading to $C_L$.
- It is much higher than $I_{\text{TAIL}}/(C_L + C_I) = 0.2\ \mathrm{mA}/5.5\ \mathrm{pF} \approx 36.4\ \mathrm{V/\mu s}$, which would wrongly assume that the inverting input remains held at virtual ground while the op amp is slewing.
