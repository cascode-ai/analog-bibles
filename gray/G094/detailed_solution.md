# Detailed solution - G094

First derive the weak-inversion current transfer characteristic $I_{OUT}(I_{IN})$ of the MOS peaking current source with $R = 10\ \mathrm{k\Omega}$ fixed. Because $I_{OUT}(I_{IN})$ rises from zero, reaches a peak, and then falls exponentially, any target output current below the peak is achieved at two distinct input currents. Solve the resulting transcendental equation for both roots, then apply the weak-inversion boundary $V_{GS} - V_t < 0$ (i.e., $W/L > I_D/I_t$) to both transistors for each operating point.

### Step 1 — Transfer characteristic and peak output current

Because MOSFET gate currents are zero ($I_{G1} = I_{G2} = 0$), the entire input current $I_{IN}$ flows through $R$ into the drain of $M_1$, giving $I_{D1} = I_{IN}$. Both sources are tied to ground, $M_1$'s gate sits at the top of $R$, and $M_1$'s drain (tied to $M_2$'s gate) sits at the bottom of $R$, so KVL gives

$$
V_{GS2} = V_{GS1} - I_{IN}R .
$$

Both devices are identical and operate in weak inversion ($V_{DS} > 3V_T$), where $I_D = (W/L)\,I_t\exp[(V_{GS} - V_t)/(nV_T)]$. Taking the ratio $I_{OUT}/I_{IN} = I_{D2}/I_{D1}$ cancels $(W/L)\,I_t$ and $V_t$:

$$
\frac{I_{OUT}}{I_{IN}} = \exp\!\left(\frac{V_{GS2} - V_{GS1}}{nV_T}\right) = \exp\!\left(-\frac{I_{IN}R}{nV_T}\right).
$$

Defining the characteristic current $I_0 = nV_T/R$ yields

$$
I_{OUT} = I_{IN}\exp\!\left(-\frac{I_{IN}}{I_0}\right), \qquad I_0 = \frac{nV_T}{R} = \frac{(1.5)(26\ \mathrm{mV})}{10\ \mathrm{k\Omega}} = \frac{39\ \mathrm{mV}}{10\ \mathrm{k\Omega}} = 3.9\ \mu\mathrm{A}.
$$

Differentiating with respect to $I_{IN}$ gives

$$
\frac{dI_{OUT}}{dI_{IN}} = \left(1 - \frac{I_{IN}}{I_0}\right)\exp\!\left(-\frac{I_{IN}}{I_0}\right) = 0 \implies I_{IN} = I_0 = 3.9\ \mu\mathrm{A},
$$

where the peak output current is $I_{OUT,\max} = I_0/e = 3.9\ \mu\mathrm{A}/e \approx 1.435\ \mu\mathrm{A} \approx 1.43\ \mu\mathrm{A}$. Since the target $I_{OUT} = 0.1\ \mu\mathrm{A}$ lies below $I_{OUT,\max}$, there is one root on the rising branch ($I_{IN} < I_0$) and one root on the falling branch ($I_{IN} > I_0$).

![Peaking-source transfer curve: output current versus input current for R = 10 kΩ, peaking at 1.43 µA and crossing the 0.1 µA target at 0.103 µA and 20.8 µA](/q/G094/solution-curves.svg)

### Step 2 — Low-current solution (rising branch)

For $I_{IN} \ll I_0$, the exponential factor is close to $1$, so rearranging as $I_{IN} = I_{OUT}\exp(I_{IN}/I_0)$ gives a rapidly converging fixed-point iteration. Starting from $I_{IN}^{(0)} = 0.1\ \mu\mathrm{A}$:

$$
\begin{aligned}
I_{IN}^{(1)} &= (0.1\ \mu\mathrm{A})\exp\!\left(\frac{0.1\ \mu\mathrm{A}}{3.9\ \mu\mathrm{A}}\right) = 0.10260\ \mu\mathrm{A}, \\
I_{IN}^{(2)} &= (0.1\ \mu\mathrm{A})\exp\!\left(\frac{0.10260\ \mu\mathrm{A}}{3.9\ \mu\mathrm{A}}\right) = 0.10267\ \mu\mathrm{A}.
\end{aligned}
$$

Further iterations stay at $I_{IN} \approx 0.1027\ \mu\mathrm{A} \approx 0.103\ \mu\mathrm{A}$. At this point the resistor drops only $I_{IN}R \approx 1.03\ \mathrm{mV}$ ($0.0263\,nV_T$), so the circuit behaves almost like a $1{:}1$ current mirror.

### Step 3 — High-current solution (falling branch)

On the falling branch ($I_{IN} > I_0$), take natural logarithms to form a contracting iteration:

$$
I_{IN} = I_0\ln\!\left(\frac{I_{IN}}{I_{OUT}}\right) = (3.9\ \mu\mathrm{A})\ln\!\left(\frac{I_{IN}}{0.1\ \mu\mathrm{A}}\right).
$$

Starting from $I_{IN}^{(0)} = 20\ \mu\mathrm{A}$:

$$
\begin{aligned}
I_{IN}^{(1)} &= (3.9\ \mu\mathrm{A})\ln(200) = 20.663\ \mu\mathrm{A}, \\
I_{IN}^{(2)} &= (3.9\ \mu\mathrm{A})\ln(206.63) = 20.791\ \mu\mathrm{A}, \\
I_{IN}^{(3)} &= (3.9\ \mu\mathrm{A})\ln(207.91) = 20.815\ \mu\mathrm{A}, \\
I_{IN}^{(4)} &= (3.9\ \mu\mathrm{A})\ln(208.15) = 20.819\ \mu\mathrm{A},
\end{aligned}
$$

converging to $I_{IN} \approx 20.82\ \mu\mathrm{A} \approx 20.8\ \mu\mathrm{A}$ (check: $(3.9\ \mu\mathrm{A})\ln(20.82/0.1) = (3.9\ \mu\mathrm{A})(5.3385) = 20.82\ \mu\mathrm{A}$). Here the resistor drops $I_{IN}R \approx 208.2\ \mathrm{mV} \approx 208\ \mathrm{mV}$, or $5.34\,nV_T$, dividing the current by $208.2$ ($\approx 208$). This falling-side branch is the one normally used to generate a small output current ($I_{OUT} \ll I_{IN}$).

### Step 4 — Minimum $W/L$ and operating-region check

Inverting the weak-inversion current law gives

$$
V_{GS} - V_t = nV_T\ln\!\left(\frac{I_D}{(W/L)\,I_t}\right) < 0 \iff \frac{I_D}{(W/L)\,I_t} < 1 \iff \frac{W}{L} > \frac{I_D}{I_t}.
$$

Because $M_1$ and $M_2$ are identical and $I_{D1} = I_{IN} > I_{OUT} = I_{D2}$ on both branches, $M_1$ has the larger gate-source voltage and sets the minimum $W/L$ for the pair ($M_2$ at $0.1\ \mu\mathrm{A}$ requires only $W/L > 1$ in both cases):

| Solution | $I_{IN}$ | Exact bound $W/L > I_{IN}/I_t$ | Rounded $W/L$ limit |
|---|---:|---:|---:|
| Low-current (rising) | $0.1027\ \mu\mathrm{A}$ ($\approx 0.103\ \mu\mathrm{A}$) | $> 1.027$ | $> 1.03$ |
| High-current (falling) | $20.82\ \mu\mathrm{A}$ ($\approx 20.8\ \mu\mathrm{A}$) | $> 208.2$ | $> 208$ |

As a consistency check on $V_{DS} > 3V_T = 78\ \mathrm{mV}$, $M_1$'s drain is tied to $M_2$'s gate, so $V_{DS1} = V_{GS2} = V_{GS1} - I_{IN}R$. Right at the weak-inversion boundary ($V_{GS1} \to V_t^-$), $V_{DS1} \to V_t - 1.03\ \mathrm{mV}$ for the low root and $V_t - 208\ \mathrm{mV}$ for the high root, which satisfies $V_{DS1} > 78\ \mathrm{mV}$ for any typical threshold voltage $V_t > 0.29\ \mathrm{V}$ (while $M_2$ requires output voltage $V_{DS2} > 78\ \mathrm{mV}$).

In summary: $I_{IN} \approx 0.103\ \mu\mathrm{A}$ ($0.1027\ \mu\mathrm{A}$) with $W/L > 1.03$ ($1.027$), or $I_{IN} \approx 20.8\ \mu\mathrm{A}$ ($20.82\ \mu\mathrm{A}$) with $W/L > 208.2$ ($\approx 208$).
