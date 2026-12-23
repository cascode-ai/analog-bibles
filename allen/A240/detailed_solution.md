# Detailed solution - A240

M1's drain current flows through the diode-connected PMOS M2 and is mirrored by M3 into the output node. Because both M1's source and M3's drain inject in-phase signal current into the output, the mirror creates local negative feedback that multiplies the follower's effective transconductance by $1 + g_{m3}/g_{m2} = 1 + B$. We first derive the small-signal gain and output resistance in terms of the transconductances and $R_L$, then solve for the dc operating point (verifying saturation for all devices), and finally compute the numerical values.

### Step 1 — Small-signal equations

Ignore $r_{ds}$ and bulk effects ($g_{mb} = 0$), and treat the $+3\ \mathrm{V}$ supply as ac ground and the ideal 1-mA current sink as an ac open circuit.

1. **M1 current:** From drain to source,
   $$
   i_{d1} = g_{m1}v_{gs1} = g_{m1}(v_{in} - v_{out}),
   $$
   which enters the output node from M1's source.

2. **M2–M3 current mirror:** M2 is diode-connected with its source at ac ground, so $v_{sg2} = -v_{d2} = -v_{d1}$. KCL at the M1/M2 drain node gives
   $$
   i_{d2} = g_{m2}v_{sg2} = i_{d1} \quad\Rightarrow\quad v_{sg2} = \frac{i_{d1}}{g_{m2}} = \frac{g_{m1}}{g_{m2}}(v_{in} - v_{out}).
   $$
   Since M3 shares M2's gate and source ($v_{sg3} = v_{sg2}$), its small-signal drain current entering the output node is
   $$
   i_{d3} = g_{m3}v_{sg3} = \frac{g_{m3}}{g_{m2}}\,i_{d1} = \frac{g_{m3}}{g_{m2}}\,g_{m1}(v_{in} - v_{out}).
   $$

3. **Mirror ratio in saturation:** With channel-length modulation ignored ($\lambda = 0$) and $V_{SG3} = V_{SG2}$, the dc and small-signal mirror ratios are equal:
   $$
   B = \frac{I_{D3}}{I_{D2}} = \frac{(W/L)_3}{(W/L)_2} = \frac{100/1}{1/1} = 100, \qquad
   \frac{g_{m3}}{g_{m2}} = \sqrt{\frac{2K'_P(W/L)_3 I_{D3}}{2K'_P(W/L)_2 I_{D2}}} = \frac{(W/L)_3}{(W/L)_2} = B = 100.
   $$

4. **Output-node KCL:** Summing the currents from M1's source and M3's drain into $R_L$:
   $$
   i_{d1} + i_{d3} = g_{m1}\!\left(1 + \frac{g_{m3}}{g_{m2}}\right)(v_{in} - v_{out}) = (1+B)\,g_{m1}(v_{in} - v_{out}) = \frac{v_{out}}{R_L}.
   $$

### Step 2 — Gain and output resistance expressions

Solving the output-node KCL for $v_{out}/v_{in}$ yields
$$
\frac{v_{out}}{v_{in}}
= \frac{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}{1 + g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)R_L}
= \frac{g_{m1}(g_{m2}+g_{m3})R_L}{g_{m2} + g_{m1}(g_{m2}+g_{m3})R_L}
= \frac{(1+B)g_{m1}R_L}{1 + (1+B)g_{m1}R_L}
= \frac{101\,g_{m1}R_L}{1 + 101\,g_{m1}R_L}.
$$

To find $R_{out}$ looking back into the circuit from the output (excluding $R_L$, as indicated by the arrow in Fig. 1), set $v_{in} = 0$, disconnect $R_L$, and apply a test voltage $v_x$ at the output node. Then $v_{gs1} = -v_x$, giving $i_{d1} = -g_{m1}v_x$ and $i_{d3} = -(g_{m3}/g_{m2})g_{m1}v_x$. Because both pull-up currents decrease as $v_x$ increases, the test source must supply a positive current $i_x$ into the circuit:
$$
i_x = -i_{d1} - i_{d3} = g_{m1}\!\left(1 + \frac{g_{m3}}{g_{m2}}\right)v_x = (1+B)\,g_{m1}v_x.
$$
Hence
$$
R_{out} = \frac{v_x}{i_x}
= \frac{1}{g_{m1}\!\left(1 + \dfrac{g_{m3}}{g_{m2}}\right)}
= \frac{g_{m2}}{g_{m1}(g_{m2}+g_{m3})}
= \frac{1}{(1+B)g_{m1}}
= \frac{1}{101\,g_{m1}}.
$$

### Step 3 — DC bias currents and saturation check

Since the dc output voltage is $V_{out,\mathrm{dc}} = 0\ \mathrm{V}$, the load resistor $R_L$ carries no dc current. The 1-mA current sink takes the sum of M1's current and M3's mirrored copy ($I_{D3} = B I_{D2} = B I_{D1}$):
$$
I_{D1} + B I_{D1} = 1\ \mathrm{mA}
\quad\Rightarrow\quad
I_{D1} = I_{D2} = \frac{1\ \mathrm{mA}}{101} = 9.901\ \mu\mathrm{A}, \qquad
I_{D3} = \frac{100}{101}\ \mathrm{mA} = 0.9901\ \mathrm{mA}.
$$

Check saturation using the quadratic MOSFET saturation model $I_D = \frac{1}{2}K'(W/L)V_{OV}^2$, i.e., $V_{OV} = \sqrt{2I_D/[K'(W/L)]}$:

- **M1:**
  $$
  V_{OV1} = V_{GS1} - V_{TN} = \sqrt{\frac{2(9.901\ \mu\mathrm{A})}{(110\ \mu\mathrm{A/V^2})(100)}} = 0.0424\ \mathrm{V}
  \quad (V_{in,\mathrm{dc}} = V_{GS1} = 0.742\ \mathrm{V}).
  $$
- **M2 (diode-connected):** always saturated while conducting, with
  $$
  V_{OV2} = V_{SG2} - |V_{TP}| = \sqrt{\frac{2(9.901\ \mu\mathrm{A})}{(50\ \mu\mathrm{A/V^2})(1)}} = 0.629\ \mathrm{V},
  $$
  giving $V_{SG2} = 0.7 + 0.629 = 1.329\ \mathrm{V}$ and $V_{D1} = V_{D2} = 3 - 1.329 = 1.671\ \mathrm{V}$. Since $V_{DS1} = V_{D1} - V_{out,\mathrm{dc}} = 1.671\ \mathrm{V} > V_{OV1} = 0.0424\ \mathrm{V}$, M1 is saturated.
- **M3:** $V_{OV3} = V_{OV2} = 0.629\ \mathrm{V}$ and $V_{SD3} = 3 - 0 = 3.0\ \mathrm{V} > V_{OV3}$, so M3 is also saturated.

### Step 4 — Numerical values

Using $g_m = \sqrt{2K'(W/L)I_D}$ and keeping unrounded intermediate values:
$$
g_{m1} = \sqrt{2K'_N\left(\frac{W}{L}\right)_1 I_{D1}}
= \sqrt{2(110\ \mu\mathrm{A/V^2})(100)(9.901\ \mu\mathrm{A})}
= 466.7\ \mu\mathrm{S}.
$$
Multiplying by $1 + B = 101$ and $R_L = 50\ \Omega$:
$$
(1+B)g_{m1} = 101(466.7\ \mu\mathrm{S}) = 47.14\ \mathrm{mS}, \qquad
(1+B)g_{m1}R_L = (47.14\ \mathrm{mS})(50\ \Omega) = 2.357.
$$
Therefore,
$$
\frac{v_{out}}{v_{in}} = \frac{2.357}{1 + 2.357} = \frac{2.357}{3.357} = 0.702\ \mathrm{V/V} \approx 0.70\ \mathrm{V/V}, \qquad
R_{out} = \frac{1}{47.14\ \mathrm{mS}} = 21.2\ \Omega \approx 21\ \Omega.
$$

If the 50-$\Omega$ load is included in parallel, the total small-signal resistance at the output node is $R_{out}\parallel R_L = (21.21\ \Omega)(50\ \Omega)/(21.21\ \Omega + 50\ \Omega) = 14.9\ \Omega \approx 15\ \Omega$. Without the current mirror, $1/g_{m1}$ would be $2.14\ \mathrm{k\Omega}$; the local current feedback reduces $R_{out}$ by a factor of 101, enabling this follower to drive a 50-$\Omega$ load with a gain of about 0.70.
