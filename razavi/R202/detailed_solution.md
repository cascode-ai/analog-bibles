# Detailed solution - R202

**Approach:** In the differential half circuit the tail node P is a virtual ground, and each output is loaded by three devices: the diode-connected PMOS $M_3$, the PMOS current source $M_5$ (fixed gate bias) and the output resistance of $M_1$. Combine their small-signal resistances in parallel and apply KCL at the output.

### Model and conditions

Use the low-frequency saturation model. The drain-to-source current increment is $i_d=g_m v_{gs}+v_{ds}/r_O$, with bulks and supply at ac ground. Exchanging the halves reverses the differential-mode increments. The common source node stays in place under this exchange, so its small-signal voltage is zero and there is no small-signal drop across the tail transistor's output resistance.

### Step 1 — Small-signal resistance of each load element

Call the left output $X$ and the right output $Y$. Let $v_d=v_{in1}-v_{in2}$, with $v_{in}=v_d/2$ driving the left half. The input-device sources are at virtual ground $P$ and the PMOS sources are at $V_{DD}$, so the source-to-bulk voltages have no small-signal increments.

- Diode-connected $M_3$: with its gate and drain at X, its current $g_{m3}v_X + v_X/r_{O3}$ is proportional to $v_X$, so it is a resistance $R_{M3} = 1/g_{m3}\parallel r_{O3}$ to ac ground.
- Current source $M_5$: its gate ($V_{b1}$) and source ($V_{DD}$) are at ac ground, so $v_{gs5} = 0$ and only $R_{M5} = r_{O5}$ remains.
- Input device $M_1$: with P at ac ground, a current $g_{m1}v_{in}$ from X to ground in parallel with $r_{O1}$.

<!-- diagram: diagram-01.cir -->

### Step 2 — KCL at the output node

With $v_{in1} = +v_d/2$, $v_{in2} = -v_d/2$, KCL at X:

$$g_{m1}\frac{v_d}{2} + v_X\left(g_{m3} + \frac{1}{r_{O3}} + \frac{1}{r_{O5}} + \frac{1}{r_{O1}}\right) = 0 \quad\Longrightarrow\quad v_X = -\frac{g_{m1}}{g_{m3} + \dfrac{1}{r_{O1}} + \dfrac{1}{r_{O3}} + \dfrac{1}{r_{O5}}}\cdot\frac{v_d}{2}.$$

By symmetry $v_Y = -v_X$, so $v_{out} = 2v_X$ and

$$A_v = \frac{v_{out}}{v_{in1} - v_{in2}} = -g_{m1}\left(\frac{1}{g_{m3}}\Big\|\,r_{O1}\Big\|\,r_{O3}\Big\|\,r_{O5}\right) = -\frac{g_{m1}}{g_{m3} + 1/r_{O1} + 1/r_{O3} + 1/r_{O5}} .$$

### Step 3 — Effect of splitting the bias current

At the bias point $M_1$ carries $I_{D1} = I_{SS}/2$, of which $M_5$ supplies a fixed part $I_{D5}$, so the diode carries only

$$I_{D3} = I_{D1} - I_{D5}.$$

In the square-law bias approximation, let $\beta=\mu C_{ox}(W/L)$. From $I_D=\beta V_{ov}^2/2$, use $g_m=\sqrt{2\beta I_D}$ and the small-signal approximation $r_O\approx1/(\lambda I_D)$. Splitting the branch current reduces $I_{D3}$ and thus $g_{m3}$. At the same input transconductance, the gain magnitude increases if the total output conductance in Step 2 decreases. For PMOS devices with the same $\lambda_p$, $1/r_{O3}+1/r_{O5}\approx\lambda_p I_{D1}$, matching the output conductance of a single diode-connected device with the same $\lambda_p$ carrying the whole current. The lower $g_{m3}$ then increases the gain magnitude.

For a numerical check, take $I_{SS} = 1$ mA, $I_{D5} = 0.4$ mA, $W/L = 50/0.5$ for all devices, $\mu_nC_{ox} = 134\ \mu\mathrm{A/V^2}$, $\mu_pC_{ox} = 38.4\ \mu\mathrm{A/V^2}$, $\lambda_n = 0.1\ \mathrm{V^{-1}}$ and $\lambda_p = 0.2\ \mathrm{V^{-1}}$ (example values):

$$
\begin{aligned}
g_{m1} &= \sqrt{2(134\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})} = 3.66\ \mathrm{mS},\\
g_{m3} &= \sqrt{2(38.4\ \mu\mathrm{A/V^2})(100)(0.1\ \mathrm{mA})} = 0.876\ \mathrm{mS},\\
r_{O1} &= \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega\ \ (0.05\ \mathrm{mS}),\\
r_{O3} &= \frac{1}{(0.2\ \mathrm{V^{-1}})(0.1\ \mathrm{mA})} = 50\ \mathrm{k}\Omega\ \ (0.02\ \mathrm{mS}),\\
r_{O5} &= \frac{1}{(0.2\ \mathrm{V^{-1}})(0.4\ \mathrm{mA})} = 12.5\ \mathrm{k}\Omega\ \ (0.08\ \mathrm{mS}),\\
A_v &= -\frac{3.66}{0.876 + 0.05 + 0.02 + 0.08} = -\frac{3.66}{1.026} = -3.57 .
\end{aligned}
$$

With plain diode loads carrying the full 0.5 mA, $g_{m3}$ would be $\sqrt{2(3.84\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 1.96$ mS and $r_{O3} = 10\ \mathrm{k}\Omega$, giving $A_v = -3.66/(1.96 + 0.05 + 0.1) \approx -1.735$: bleeding 80 % of the load current through $M_5$ roughly doubles the gain.

### Result

$$A_v = \frac{V_{out}}{V_{in1} - V_{in2}} = -g_{m1}\left(\frac{1}{g_{m3}}\Big\|\,r_{O1}\Big\|\,r_{O3}\Big\|\,r_{O5}\right).$$

The result uses the individual device parameters at the stated saturation bias. The bias sets the share of DC current carried by $M_5$.

**Common mistake:** Treating $M_5$ as another diode and writing $g_{m1}/(g_{m3} + g_{m5})$. $M_5$'s gate is at a fixed bias, not at X, so it contributes only $r_{O5}$.

**Common mistake:** Modeling $M_3$ as a fixed-bias current source. Its gate follows the drain at $X$, so the small-signal model adds a conductance $g_{m3}$ to $1/r_{O3}$.

**Common mistake:** Assigning the same small-signal parameters to every device. Evaluate $g_{m3}$ at the bias current $I_{D1}-I_{D5}$.
