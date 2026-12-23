# Detailed solution - A239

For a $0.5\ \mathrm{V}$ input the output moves far from the quiescent point, so solve the large-signal circuit directly. Guess which device conducts, write KCL at the output with the square-law current, solve, and verify the assumed operating regions.

### Step 1 — Gate voltages and the likely state

With $v_{IN}=0.5\ \mathrm{V}$ the two $0.7\ \mathrm{V}$ bias batteries place the gates at

$$
V_{G1}=0.5+0.7=1.2\ \mathrm{V},\qquad V_{G2}=0.5-0.7=-0.2\ \mathrm{V}.
$$

M2 is a p-channel device with its source at $v_{OUT}$, so it conducts only if

$$
V_{SG2}=v_{OUT}-V_{G2}=v_{OUT}-(-0.2\ \mathrm{V})>|V_{TP}|=0.5\ \mathrm{V}
\quad\Longleftrightarrow\quad
v_{OUT}>0.3\ \mathrm{V}.
$$

Because a positive input pulls the output upward by less than $v_{IN}$ under the $500\ \Omega$ load, assume M2 is cut off and M1 alone drives $R_L$ in saturation.

### Step 2 — KCL with M1 saturated

With M2 off and $\lambda=0$, all of M1's saturation current flows into $R_L$:

$$
\frac{K'_N}{2}\frac{W_1}{L_1}(V_{G1}-v_{OUT}-V_{TN})^2=\frac{v_{OUT}}{R_L}.
$$

Using $\frac{K'_N}{2}\frac{W_1}{L_1}=\frac{100\ \mu\mathrm{A/V^2}}{2}\cdot 50=2.5\ \mathrm{mA/V^2}$ and $V_{G1}-V_{TN}=1.2-0.5=0.7\ \mathrm{V}$,

$$
(2.5\ \mathrm{mA/V^2})(0.7\ \mathrm{V}-v_{OUT})^2=\frac{v_{OUT}}{500\ \Omega}.
$$

Multiplying both sides by $500\ \Omega$ (note $(2.5\ \mathrm{mA/V^2})(500\ \Omega)=1.25\ \mathrm{V^{-1}}$) and writing $v=v_{OUT}$ in volts:

$$
1.25(0.7-v)^2=v\quad\Rightarrow\quad 1.25v^2-2.75v+0.6125=0,
$$

$$
v=\frac{2.75-\sqrt{2.75^2-4(1.25)(0.6125)}}{2(1.25)}=\frac{2.75-\sqrt{4.5}}{2.5}=0.2515,
$$

so $v_{OUT}=0.2515\ \mathrm{V}$. The other root, $v=(2.75+\sqrt{4.5})/2.5=1.9485\ \mathrm{V}\approx 1.95\ \mathrm{V}$, yields $V_{GS1}=1.2-1.95=-0.75\ \mathrm{V}<V_{TN}$ (and exceeds the $+1.5\ \mathrm{V}$ supply) and is rejected.

### Step 3 — Operating-region checks and comparison

- **M2 cutoff:** $v_{OUT}=0.2515\ \mathrm{V}<0.3\ \mathrm{V}$, giving $V_{SG2}=0.2515-(-0.2)=0.4515\ \mathrm{V}\approx 0.45\ \mathrm{V}<|V_{TP}|=0.5\ \mathrm{V}$, so M2 is indeed off.
- **M1 saturation:** $V_{GS1}=1.2-0.2515=0.9485\ \mathrm{V}>V_{TN}=0.5\ \mathrm{V}$ with overdrive $V_{GS1}-V_{TN}=0.4485\ \mathrm{V}\approx 0.45\ \mathrm{V}$, and $V_{DS1}=1.5-0.2515=1.2485\ \mathrm{V}\approx 1.25\ \mathrm{V}>0.4485\ \mathrm{V}$, so M1 is in saturation.
- **Load current:** $I_L=I_{D1}=0.2515\ \mathrm{V}/500\ \Omega=0.503\ \mathrm{mA}\approx 0.50\ \mathrm{mA}$, all supplied by M1.

Hence

$$
v_{OUT}\approx 0.25\ \mathrm{V}\quad(0.2515\ \mathrm{V}).
$$

**Comparison with quiescent small-signal gain:** At $v_{IN}=0\ \mathrm{V}$, symmetry gives $v_{OUT}=0\ \mathrm{V}$, $V_{GS1}=V_{SG2}=0.7\ \mathrm{V}$, $\frac{1}{2}K'_N(W_1/L_1)=\frac{1}{2}K'_P(W_2/L_2)=2.5\ \mathrm{mA/V^2}$, $I_{DQ}=(2.5\ \mathrm{mA/V^2})(0.2\ \mathrm{V})^2=100\ \mu\mathrm{A}$, and $g_{m1}=g_{m2}=2(2.5\ \mathrm{mA/V^2})(0.2\ \mathrm{V})=1.0\ \mathrm{mS}$, so the quiescent small-signal gain is $A_v=(g_{m1}+g_{m2})R_L/[1+(g_{m1}+g_{m2})R_L]=0.5$. Because the matched square-law terms cancel while both transistors conduct, $v_{OUT}=0.5\,v_{IN}$ holds exactly until M2 cuts off at $v_{IN}=0.4\ \mathrm{V}$ ($v_{OUT}=0.2\ \mathrm{V}$). At $v_{IN}=0.5\ \mathrm{V}$ the circuit has only just entered single-device operation, so the large-signal ratio $0.2515/0.5\approx 0.503$ remains very close to $0.5$.
