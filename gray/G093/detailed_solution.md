# Detailed solution - G093

In the peaking source, $I_{IN}$ flows through $R$ between the gate and the drain of $M_1$. The gate of $M_2$, tied to the drain of $M_1$, therefore sits $I_{IN}R$ below the gate of $M_1$. In weak inversion the drain current is exponential in $V_{GS}$, so this fixed voltage step divides the current by a fixed factor. Solve for $R$ from that factor. Then find the smallest $W/L$ that keeps both devices in weak inversion at their currents.

### Step 1 — Relation between the two currents

$M_1$'s gate is at the top of $R$, and its drain (and $M_2$'s gate) at the bottom; both sources are grounded (so there is no body-effect difference and both share the same $V_t$). KVL gives

$$
V_{GS2}=V_{GS1}-I_{IN}R .
$$

$M_1$ carries $I_{IN}$, because the gate draws no current. For identical devices in weak inversion, $I_D=(W/L)I_t\exp[(V_{GS}-V_t)/(nV_T)]$. Dividing the two currents cancels $(W/L)I_t$ and $V_t$:

$$
\frac{I_{OUT}}{I_{IN}}=\exp\!\left(\frac{V_{GS2}-V_{GS1}}{nV_T}\right)=\exp\!\left(-\frac{I_{IN}R}{nV_T}\right).
$$

### Step 2 — Required $R$

$$
R=\frac{nV_T}{I_{IN}}\ln\frac{I_{IN}}{I_{OUT}}=\frac{(1.5)(26\ \mathrm{mV})}{1\ \mu\mathrm A}\ln10=(39\ \mathrm{k\Omega})(2.3026)\approx89.8\ \mathrm{k\Omega}.
$$

The resistor drops $I_{IN}R\approx89.8$ mV, which is $nV_T\ln10$, the gate-voltage change for one decade of weak-inversion current. To check the $V_{DS}>3V_T=78$ mV validity condition for the exponential model: $M_1$ has $V_{DS1}=V_{GS2}=V_{GS1}-89.8$ mV (approximately $V_t-89.8$ mV near the weak-inversion boundary $W/L=10$), which is well above $78$ mV for typical MOS threshold voltages ($V_t\gtrsim0.4$ V), so $M_1$ satisfies the condition. $M_2$'s drain is the output terminal, so the external load circuit must maintain $V_{DS2}>3V_T=78$ mV for $M_2$ to follow the same exponential law.

### Step 3 — Minimum $W/L$

Inverting the weak-inversion law gives $V_{GS}-V_t$ for a drain current $I_D$:

$$
V_{GS}-V_t=nV_T\ln\frac{I_D}{(W/L)I_t}<0\quad\Longleftrightarrow\quad\frac{W}{L}>\frac{I_D}{I_t}.
$$

| Device | $I_D$ | Required $W/L$ |
|---|---|---|
| $M_1$ | 1 µA | $>10$ |
| $M_2$ | 0.1 µA | $>1$ |

The transistors are identical, so the larger current ($I_{D1}=I_{IN}$) sets the stricter requirement $W/L>10$. Thus the boundary minimum aspect ratio is

$$
\left(\frac{W}{L}\right)_{\min}=\frac{I_{IN}}{I_t}=\frac{1\ \mu\mathrm A}{0.1\ \mu\mathrm A}=10 .
$$

At $W/L=10$, $M_1$ sits right on the weak-inversion boundary ($V_{GS1}=V_t$) while $M_2$ is deeper in weak inversion ($V_{GS2}=V_t-89.8\ \mathrm{mV}<V_t$); choosing $W/L>10$ keeps both devices strictly in weak inversion ($V_{GS}-V_t<0$).
