# Detailed solution - G175

The high-gain feedback loop through $Q_{39}$–$Q_{40}$ forces $V_{B40}=V_{B39}$. Using the forward-active exponential relation $I_C = I_S\exp(V_{BE}/V_T)$ for npn devices and $|I_C| = I_S\exp(V_{EB}/V_T)$ for pnp devices (with base currents and the Early effect neglected, and all transistors at the same temperature $V_T$), we write both comparison-pair base voltages and the voltage drop across $R_{43}$ as sums of junction voltages. Because $R_{43}=R_{46}$ carry the same sensing current, their drops cancel and the output collector currents remain only as a constant product.

### Step 1 — Operating regions and the sensing branch

First check that the six translinear-loop devices ($Q_{37}$, $Q_{38}$, $Q_{43}$, $Q_{46}$, $Q_{74}$, $Q_{75}$) operate in the forward-active region:

- $Q_{37}$ (npn) and $Q_{38}$ (pnp) are diode-connected ($V_{BC}=0$), so both are forward-active.
- $Q_{46}$ (pnp) has its collector grounded ($-V_{EE}=0$) and its base at $V_{\mathrm{Nbase}} = V_{BE75} > 0$, so its collector-base junction is reverse-biased ($V_{BC46} = V_{BE75} > 0$).
- $Q_{43}$ (pnp) has $V_{B43} = V_{\mathrm{Pbase}} = V_{CC} - V_{EB74}$ and $V_{C43} = V_{B40} = V_{B39} = V_{BE37} + V_{EB38}$, so it is forward-active whenever $V_{CC} \ge V_{EB74} + V_{BE37} + V_{EB38}$ (typically $\gtrsim 2\ \mathrm{V}$).
- $Q_{74}$ (pnp) and $Q_{75}$ (npn) are forward-active for output voltages away from the supply rails.

Because all base currents ($I_{B43}$, $I_{B40}$, $I_{B46}$) are neglected, the series branch $R_{43}$–$Q_{43}$–$R_{46}$–$Q_{46}$ between $V_{CC}$ and $-V_{EE}=0$ carries one common current:

$$
I = |I_{E43}| = |I_{C43}| = |I_{E46}| = |I_{C46}|.
$$

The base of $Q_{40}$ taps the node between the collector of $Q_{43}$ and $R_{46}$.

Pbase is the common base of $Q_{43}$ and $Q_{74}$, whose emitters sit at $V_{CC}-IR_{43}$ and $V_{CC}$, respectively. Equating the two paths for $V_{CC}-V_{\mathrm{Pbase}}$ gives

$$
V_{EB74}=IR_{43}+V_{EB43}
\;\Rightarrow\;
IR_{43}=V_T\ln\frac{|I_{C74}|}{I_{S74}}-V_T\ln\frac{I}{I_{S43}}
=V_T\ln\frac{|I_{C74}|\,I_{S43}}{I_{S74}\,I}.
$$

### Step 2 — Equal base voltages of the comparison pair

Nbase is the common base of $Q_{75}$ (emitter at $-V_{EE}=0$) and $Q_{46}$ (pnp). Climbing from ground through $Q_{75}$'s base-emitter junction, $Q_{46}$'s emitter-base junction, and $R_{46}$ yields

$$
V_{B40}=V_{BE75}+V_{EB46}+IR_{46}.
$$

In the reference branch, neglecting $I_{B37}$, $I_{B38}$, and $I_{B39}$ gives $I_{C37} = |I_{C38}| = I_{REF}$. Since $Q_{38}$ has its base and collector tied to $-V_{EE}=0$, its emitter sits at $V_{EB38}$, and the base of $Q_{39}$ sits at

$$
V_{B39}=V_{BE37}+V_{EB38}.
$$

The high-gain loop enforces $V_{B40}=V_{B39}$. Solving for $IR_{46}$ and expressing each junction voltage logarithmically:

$$
IR_{46} = (V_{BE37}+V_{EB38}) - (V_{BE75}+V_{EB46})
= V_T\ln\frac{I_{REF}^2}{I_{S37}I_{S38}} - V_T\ln\frac{I_{C75}\,I}{I_{S75}I_{S46}}
= V_T\ln\frac{I_{REF}^2\,I_{S75}I_{S46}}{I_{S37}I_{S38}\,I_{C75}\,I}.
$$

### Step 3 — Cancel the resistor drops and sense current

Since $R_{43}=R_{46}$ and both resistors carry the same current $I$, the left-hand sides of Steps 1 and 2 are equal ($IR_{43}=IR_{46}$). With identical $V_T$, the arguments of the logarithms must match:

$$
\frac{|I_{C74}|\,I_{S43}}{I_{S74}\,I}=\frac{I_{REF}^2\,I_{S75}I_{S46}}{I_{S37}I_{S38}\,I_{C75}\,I}.
$$

The unknown current $I$ cancels, and because $Q_{46}$ and $Q_{43}$ are identical pnp devices ($I_{S46}=I_{S43}$), their saturation currents also cancel, leaving

$$
|I_{C74}|\,I_{C75}=I_{REF}^2\,\frac{I_{S74}}{I_{S38}}\,\frac{I_{S75}}{I_{S37}}.
$$

Each ratio compares transistors of the same polarity, so process saturation-current densities cancel and the ratios equal the relative emitter-area ratios: $I_{S74}/I_{S38}=32/1=32$ (pnp) and $I_{S75}/I_{S37}=10/1=10$ (npn).

### Step 4 — Numerical value and physical checks

Substituting $I_{REF}=7.4\ \mu\mathrm{A}$ and the two area ratios (keeping unrounded intermediate precision):

$$
|I_{C74}|\,I_{C75}=(7.4\ \mu\mathrm{A})^2(32)(10)=(54.76\ \mu\mathrm{A}^2)(320)=17{,}523.2\ \mu\mathrm{A}^2 \approx 1.75\times10^{-8}\ \mathrm{A}^2\;(17{,}500\ \mu\mathrm{A}^2).
$$

- **Zero-load quiescent current:** With $I_L = |I_{C74}| - I_{C75} = 0$, the two output currents are equal:
  $$
  |I_{C74}|=I_{C75}=\sqrt{1.75232\times10^{-8}\ \mathrm{A}^2}\approx 132.4\ \mu\mathrm{A}\approx 132\ \mu\mathrm{A}.
  $$
- **Constant-product class-AB behavior and feedback polarity:** As $I_L$ increases one output current, the other decreases inversely rather than staying clamped at a fixed minimum. The loop provides negative feedback: if $|I_{C74}|$ or $I_{C75}$ rises above the target product, $V_{B40}$ rises above $V_{B39}$, increasing $I_{C40}$ and decreasing $I_{C39}$; node 26 drops (lowering Nbase via follower $Q_{68}$ and reducing $I_{C75}$) while node 25 rises (raising Pbase via followers $Q_{64}$–$Q_{65}$ and reducing $|I_{C74}|$).
- **Role of $R_{43}=R_{46}=1.3\ \mathrm{k}\Omega$:** Although $R_{43}$ and $R_{46}$ cancel out of the final product, $R_{43}$ provides Widlar-style emitter degeneration on $Q_{43}$ that keeps the sensing current $I$ small during heavy sourcing loads (at $V_T=26\ \mathrm{mV}$, $I\approx 8.2\ \mu\mathrm{A}$ at $I_L=0$ and only $\approx 56\ \mu\mathrm{A}$ at $I_L=10\ \mathrm{mA}$, versus $(3/32)\times10\ \mathrm{mA}\approx 0.94\ \mathrm{mA}$ if $R_{43}=0$), while the matched $R_{46}$ cancels the drop $IR_{43}$ from the translinear loop.
