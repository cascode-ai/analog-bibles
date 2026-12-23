# Detailed solution - G090

For a fixed $I_{OUT}$, the only free design choice is the input current $I_{IN}$. A larger $I_{IN}$ lets $R_1$ shrink, but it widens the current ratio $I_{IN}/I_{OUT}$ and so needs a larger $R_2$. Write both resistors as functions of $I_{IN}$, add them, and set the derivative of the total resistance to zero.

### Step 1 — Both resistors as functions of $I_{IN}$

Assume both identical NPN transistors operate in the forward-active region ($Q_1$ is diode-connected with $V_{BC1}=0$, and $Q_2$ has sufficient collector bias to remain forward-active). Neglecting base currents gives $I_{C1}=I_{IN}$ and $I_{E2}=I_{C2}=I_{OUT}$. Resistor $R_1$ drops $V_{CC}-V_{BE1}$ while carrying $I_{IN}$, and KVL around the base–emitter loop gives $V_{BE1}-V_{BE2}=I_{E2}R_2=I_{OUT}R_2$. Neglecting the Early effect and using the exponential collector-current relation $I_C = I_S\exp(V_{BE}/V_T)$ for identical devices ($I_{S1}=I_{S2}=I_S$),

$$
R_1=\frac{V_{CC}-V_{BE1}}{I_{IN}},\qquad R_2=\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}} \quad (I_{IN}\ge I_{OUT}).
$$

Because $V_{BE1}=V_T\ln(I_{IN}/I_S)$ changes only logarithmically with $I_{IN}$, $V_{CC}-V_{BE1}$ can be treated as a constant during differentiation. (Differentiating $V_{BE1}(I_{IN})$ directly adds only $V_T$ to $V_{CC}-V_{BE1}$ in $dR_1/dI_{IN}=-(V_{CC}-V_{BE1}+V_T)/I_{IN}^2$, shifting the optimum by $V_T/(V_{CC}-V_{BE1})<0.1\%$.)

### Step 2 — Minimize the total resistance

$$
R_T(I_{IN})=R_1+R_2=\frac{V_{CC}-V_{BE1}}{I_{IN}}+\frac{V_T}{I_{OUT}}\ln\frac{I_{IN}}{I_{OUT}},
$$

$$
\frac{dR_T}{dI_{IN}}=-\frac{V_{CC}-V_{BE1}}{I_{IN}^2}+\frac{V_T}{I_{OUT}I_{IN}}=0
\quad\Rightarrow\quad
I_{IN}=\frac{(V_{CC}-V_{BE1})\,I_{OUT}}{V_T}.
$$

At this stationary point,

$$
\frac{d^2R_T}{dI_{IN}^2}=\frac{2(V_{CC}-V_{BE1})}{I_{IN}^3}-\frac{V_T}{I_{OUT}I_{IN}^2}=\frac{V_T}{I_{OUT}I_{IN}^2}>0,
$$

and $dR_T/dI_{IN}$ changes sign from negative to positive only once on $I_{IN}>0$, confirming a unique global minimum (with $I_{IN}/I_{OUT}=(V_{CC}-V_{BE1})/V_T\gg 1$, so $R_2>0$). Substituting $I_{IN}$ back into $R_1$ and $R_2$,

$$
R_1=\frac{V_T}{I_{OUT}},\qquad R_2=\frac{V_T}{I_{OUT}}\ln\frac{V_{CC}-V_{BE1}}{V_T}\approx\frac{V_T}{I_{OUT}}\ln\frac{V_{CC}}{V_T}\quad(V_{BE1}\ll V_{CC}).
$$

At the optimum, $R_1$ drops $V_{CC}-V_{BE1}$ while carrying $I_{IN}=(V_{CC}-V_{BE1})I_{OUT}/V_T$, which cancels $V_{CC}-V_{BE1}$ and makes $R_1$ equal to $V_T/I_{OUT}$, the small-signal resistance $1/g_{m2}$ of the output transistor $Q_2$.

### Step 3 — Values for $V_{CC}=30\ \mathrm{V}$, $I_{OUT}=5\ \mu\mathrm{A}$

Using $V_T=26\ \mathrm{mV}$ and neglecting $V_{BE1}\ll V_{CC}$ (keeping unrounded intermediate values):

$$
R_1=\frac{26\ \mathrm{mV}}{5\ \mu\mathrm{A}}=5.2\ \mathrm{k\Omega},\qquad
R_2=(5.2\ \mathrm{k\Omega})\ln\frac{30\ \mathrm{V}}{26\ \mathrm{mV}}\approx (5.2\ \mathrm{k\Omega})\ln(1153.85)\approx (5.2\ \mathrm{k\Omega})(7.051)\approx 36.7\ \mathrm{k\Omega},
$$

$$
I_{IN}=\frac{(30\ \mathrm{V})(5\ \mu\mathrm{A})}{26\ \mathrm{mV}}\approx 5.77\ \mathrm{mA}\quad(\approx 5.8\ \mathrm{mA}).
$$

The minimum total resistance is $R_1+R_2\approx 41.9\ \mathrm{k\Omega}$ ($\approx 42\ \mathrm{k\Omega}$). Retaining $V_{BE1}=0.7\ \mathrm{V}$ gives $(V_{CC}-V_{BE1})/V_T\approx 1126.92$, $R_2\approx 36.5\ \mathrm{k\Omega}$, $I_{IN}\approx 5.63\ \mathrm{mA}$ ($\approx 5.6\ \mathrm{mA}$), and $R_1+R_2\approx 41.7\ \mathrm{k\Omega}$, with $R_1=5.2\ \mathrm{k\Omega}$ unchanged.

### Step 4 — Practicality

These values are not practical. The reference branch draws about $5.6\text{–}5.8\ \mathrm{mA}$—more than $1000$ times the $5\ \mu\mathrm{A}$ output—and dissipates $V_{CC}I_{IN}\approx (30\ \mathrm{V})(5.77\ \mathrm{mA})\approx 0.173\ \mathrm{W}$ ($\approx 0.17\ \mathrm{W}$; or $\approx 0.169\ \mathrm{W}$ with $V_{BE1}=0.7\ \mathrm{V}$), almost all of it in $R_1$. The point of a Widlar source is to generate a small current without large resistors or large standby power. Moreover, the resistance saving is small: choosing $R_1=30\ \mathrm{k\Omega}$ with $V_{BE1}=0.7\ \mathrm{V}$ gives $I_{IN}\approx 0.977\ \mathrm{mA}$ ($\approx 1\ \mathrm{mA}$) and $R_2\approx 27.4\ \mathrm{k\Omega}$ (total $\approx 57.4\ \mathrm{k\Omega}$), which uses only $\approx 15.7\ \mathrm{k\Omega}$ more total resistance while cutting power to $\approx 0.029\ \mathrm{W}$ (roughly one-sixth of the power). In practice, $I_{IN}$ is chosen from a power or area budget well below this minimum-resistance "optimum".
