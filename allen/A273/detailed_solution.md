# Detailed solution - A273

A falling output ($dv_{\mathrm{out}}/dt < 0$) can be limited in two places: internally, where the first stage can source at most the tail current $I_5$ into $C_c$, and at the output stage, where M6 cuts off and the current sink M7 must sink both the discharge current from $C_L$ and the current arriving through $C_c$. The negative slew rate is the smaller of the two limits.

### Step 1 — Internal (compensation-capacitor) limit

Apply a large negative differential input step ($v_{\mathrm{in}} = v_+ - v_- < 0$, i.e., the gate of M1 is much higher than the gate of M2). All of the tail current $I_5$ is steered through M1 while M2 cuts off ($i_{D2} = 0$). The PMOS current mirror M3–M4 replicates $i_{D1} = I_5$ into M4, so M4 can deliver at most $I_5$ into the first-stage output node (the gate of M6, $v_1$) and hence into the left plate of $C_c$. With $v_1$ changing little during internal-limited slewing ($dv_1/dt \approx 0$), the current through $C_c$ toward the output node is $i_c = C_c\,d(v_1 - v_{\mathrm{out}})/dt \approx -C_c\,dv_{\mathrm{out}}/dt$, giving the internal falling-rate limit

$$
SR_{\mathrm{int}}=\frac{I_5}{C_c}=\frac{45.7\ \mu\mathrm{A}}{5\ \mathrm{pF}}=9.14\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

### Step 2 — Output-stage limit

To find the maximum falling rate that the output stage can sustain, let $v_1$ rise until the p-channel output transistor M6 cuts off ($i_{D6} = 0$). The n-channel sink M7 draws its fixed current $I_7$ out of the output node; by KCL at $v_{\mathrm{out}}$, this current equals the sum of the discharge current coming from $C_L$ ($-C_L\,dv_{\mathrm{out}}/dt > 0$) and the current $i_c$ arriving through $C_c$ from the first stage:

$$
-C_L\frac{dv_{\mathrm{out}}}{dt} + i_c = I_7.
$$

Two standard textbook models evaluate this output-stage limit:

1. **Constant-$I_5$ ($C_c$ current from saturated M4):** Taking the maximum first-stage current $i_c = I_5$ gives

$$
C_L\frac{dv_{\mathrm{out}}}{dt}=-(I_7-I_5)\;\Rightarrow\;
SR_{\mathrm{out}}=\frac{I_7-I_5}{C_L}=\frac{(228-45.7)\ \mu\mathrm{A}}{20\ \mathrm{pF}}=\frac{182.3\ \mu\mathrm{A}}{20\ \mathrm{pF}}=9.115\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

2. **Clamped first-stage node (M4 in triode during sustained output-limited slewing):** When $I_7 < I_5(1 + C_L/C_c)$, $v_1$ rises until M4 enters the triode region near $+1.5\ \mathrm{V}$ ($dv_1/dt \approx 0$), reducing $i_c$ to $-C_c\,dv_{\mathrm{out}}/dt < I_5$. M7 then discharges $C_L$ and $C_c$ in parallel:

$$
-(C_L+C_c)\frac{dv_{\mathrm{out}}}{dt}=I_7\;\Rightarrow\;
SR_{\mathrm{out}}=\frac{I_7}{C_L+C_c}=\frac{228\ \mu\mathrm{A}}{25\ \mathrm{pF}}=9.12\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}.
$$

Although these two output-limit expressions differ when $I_7 < I_5(1 + C_L/C_c)$ (the first describes the initial slope while M4 stays saturated, and the second describes the sustained slope once $v_1$ clamps near $+1.5\ \mathrm{V}$), both yield the exact same crossover condition with the internal limit $I_5/C_c$:

$$
I_7 = I_5\!\left(1 + \frac{C_L}{C_c}\right).
$$

(If $I_7$ exceeds this threshold, M6 remains lightly on to absorb the excess current $I_7 - I_5(1 + C_L/C_c)$, and the slew rate stays internally limited at $I_5/C_c$.)

### Step 3 — Negative slew rate

From Fig. 1, the bias mirror ratio $(W/L)_7/(W/L)_5 = 10/2 = 5$ sets $I_7 = 5I_5$ by design (with the given three-significant-figure values, $I_7 = 228\ \mu\mathrm{A} \approx 5I_5 = 228.5\ \mu\mathrm{A}$), while $C_L = 4C_c$. Thus the crossover condition $I_7 = I_5(1 + C_L/C_c)$ holds within rounding, and both limits coincide:

$$
SR^-=\min\!\left[\frac{I_5}{C_c},\ \frac{I_7-I_5}{C_L}\right]=\min(9.14,\ 9.115)\ \mathrm{V/\mu s}\approx 9.1\ \mathrm{V/\mu s}
$$

(equally, $\min[I_5/C_c,\ I_7/(C_L+C_c)] = \min(9.14,\ 9.12)\ \mathrm{V/\mu s} \approx 9.1\ \mathrm{V/\mu s}$).
