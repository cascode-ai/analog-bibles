# Detailed solution - A215

Find the quiescent current of M1 at $v_{OUT}=0$ V, compute its small-signal parameters, and evaluate the low-frequency conductance seen looking into the output node with the input held at ac ground.

### Step 1 — Operating point

At dc, the 50-pF load capacitor $C_L$ is an open circuit. At $v_{OUT}=0$ V, the 10-kΩ load resistor $R_L$ also carries no current, so KCL at the output node sets M1's drain current equal to the ideal current sink $I_Q = 200\ \mu\mathrm A$:

$$
I_{D1}=I_Q+\frac{v_{OUT}}{R_L}=200\ \mu\mathrm A.
$$

With $\beta_1=K'_N(W/L)=(110\ \mu\mathrm{A/V^2})(100)=11\ \mathrm{mA/V^2}$, the drain sits at $+2.5$ V and the source at $0$ V, so $V_{DS1}=2.5$ V. Neglecting $(1+\lambda V_{DS1})$ for a first-order bias check gives an overdrive voltage $V_{OV1}=\sqrt{2I_{D1}/\beta_1}\approx 0.191$ V (or $V_{OV1}=\sqrt{2I_{D1}/[\beta_1(1+\lambda V_{DS1})]}=2/11\ \mathrm V\approx 0.182$ V when retaining $1+\lambda V_{DS1}=1.10$). In either case, $V_{DS1}=2.5\ \mathrm V\gg V_{OV1}$ confirms M1 is firmly in saturation, and the required input voltage $v_{IN}=V_{GS1}+v_{OUT}=V_T+V_{OV1}\approx 0.89$ V ($0.88$ V with $1+\lambda V_{DS1}$) lies well inside the allowed $[-2.5\ \mathrm V,\,+2.5\ \mathrm V]$ range.

### Step 2 — Small-signal parameters

Differentiating the saturation square-law model $i_D=\frac{1}{2}K'_N(W/L)(v_{GS}-V_T)^2(1+\lambda v_{DS})$ and applying the standard first-order approximation ($\lambda V_{DS1}\ll 1$ omitted in $I_{D1}$ and $g_{m1}$),

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L} I_{D1}}=\sqrt{2(110\ \mu\mathrm{A/V^2})(100)(200\ \mu\mathrm A)}=2.098\ \mathrm{mS},
$$

$$
g_{ds1}=\lambda I_{D1}=(0.04\ \mathrm{V^{-1}})(200\ \mu\mathrm A)=8.0\ \mu\mathrm S.
$$

The bulk effect is ignored ($g_{mbs1}=0$), and the ideal dc current sink adds no small-signal conductance.

*(Exact $1+\lambda V_{DS1}$ check)* Because $\lambda V_{DS1}=(0.04\ \mathrm{V^{-1}})(2.5\ \mathrm V)=0.10$, retaining the factor $1+\lambda V_{DS1}=1.10$ in the bias equation yields

$$
g_{m1}=\sqrt{2K'_N\frac{W}{L}I_{D1}(1+\lambda V_{DS1})}=2.200\ \mathrm{mS},\qquad
g_{ds1}=\frac{\lambda I_{D1}}{1+\lambda V_{DS1}}=7.27\ \mu\mathrm S.
$$

### Step 3 — Output resistance

Small-signal output resistance is evaluated at low (midband) frequencies, where $C_L=50$ pF is an open circuit. Set $v_{in}=0$ and apply a test voltage $v_t$ at the output node. Both the gate ($v_{in}=0$) and the drain ($+2.5$ V supply) are at ac ground, so $v_{gs1}=-v_t$ and $v_{ds1}=-v_t$. Looking into M1's source alone (excluding $R_L$), KCL gives the test current

$$
i_t=-g_{m1}v_{gs1}-g_{ds1}v_{ds1}=-g_{m1}(-v_t)-g_{ds1}(-v_t)=(g_{m1}+g_{ds1})v_t .
$$

Hence, using the standard first-order parameters,

$$
R_{out}=\frac{v_t}{i_t}=\frac{1}{g_{m1}+g_{ds1}}=\frac{1}{2.106\ \mathrm{mS}}=475\ \Omega\approx\frac{1}{g_{m1}}=477\ \Omega .
$$

The output resistance is set by $1/g_{m1}$; $g_{ds1}$ lowers it by less than 0.4%. If the 10-kΩ load resistor is counted as part of the output node, it appears in parallel with M1's source:

$$
R_{out,\mathrm{total}}=\frac{1}{g_{m1}+g_{ds1}+1/R_L}=\frac{1}{2.206\ \mathrm{mS}}\approx 453\ \Omega,
$$

or $1/(g_{m1}+1/R_L)\approx 455\ \Omega$ if $g_{ds1}$ is omitted.

With the exact $(1+\lambda V_{DS1})=1.10$ parameters from Step 2 ($g_{m1}=2.200$ mS, $g_{ds1}=7.27\ \mu$S), the corresponding values are $R_{out}=1/(g_{m1}+g_{ds1})\approx 453\ \Omega$ ($1/g_{m1}\approx 455\ \Omega$) excluding $R_L$, and $R_{out,\mathrm{total}}=1/(g_{m1}+g_{ds1}+1/R_L)\approx 433\ \Omega$ ($\approx 435\ \Omega$ without $g_{ds1}$) including $R_L$.
