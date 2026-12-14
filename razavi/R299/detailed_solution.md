# Detailed solution - R299

### Identify the input port and transistor connections

The input impedance $Z_{in}$ is measured looking into node X, to the right of $R_S$. Take $I_x$ positive into that port. With the signal generator attached, $V_{in} = V_X + R_S I_x$.

Both transistors operate in saturation. $M_1$ is an NMOS common-source stage from X to the output ($V_{out}$) with its source at ground. $M_2$ is a PMOS common-source stage with its source at $V_{DD}$ (AC ground), gate at $V_{out}$, and drain at X. Because both sources are tied to AC ground, body effect does not enter ($g_{mb1} = g_{mb2} = 0$). The ideal current sources $I_1$ and $I_2$ are AC opens. Fig. 6.60(b) specifies $\lambda \ne 0$, so finite output resistances $r_{O1}$ (from $V_{out}$ to ground) and $r_{O2}$ (from X to AC ground) are retained. A positive $V_{out}$ reduces the PMOS current injected into X, which corresponds to an incremental current $g_{m2}V_{out}$ leaving X.

<!-- diagram: diagram-01.cir -->

The small-signal diagram above shows the low-frequency (capacitance-free) core; the device capacitances $C_X$, $C_Y$, and $C_F$ are added in parallel with the corresponding nodes in the frequency-response step below.

### Low-frequency current balances

At $s = 0$, KCL at the output node gives

$$
g_{m1}V_X + \frac{V_{out}}{r_{O1}} = 0 \quad\Longrightarrow\quad V_{out} = -g_{m1}r_{O1}V_X.
$$

KCL at node X gives

$$
I_x = \frac{V_X}{r_{O2}} + g_{m2}V_{out} = \left(\frac{1}{r_{O2}} - g_{m1}g_{m2}r_{O1}\right)V_X = \frac{1 - g_{m1}r_{O1}g_{m2}r_{O2}}{r_{O2}}\,V_X.
$$

Therefore

$$
Z_{in}(0) = \frac{V_X}{I_x} = \frac{r_{O2}}{1 - g_{m1}r_{O1}g_{m2}r_{O2}}.
$$

Substituting $I_x$ into $V_{in} = V_X + R_S I_x$ yields

$$
V_{in} = V_X\left[1 + \frac{R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}{r_{O2}}\right] = \frac{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}{r_{O2}}\,V_X,
$$

and combining this with $V_{out} = -g_{m1}r_{O1}V_X$ gives

$$
H(0) = \frac{V_{out}}{V_{in}}(0) = \frac{-g_{m1}r_{O1}r_{O2}}{r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})}.
$$

For the sign and stability regimes, let $L = g_{m1}r_{O1}g_{m2}r_{O2}$. The low-frequency input resistance $Z_{in}(0)$ is negative for $L > 1$, infinite at $L = 1$, and positive for $L < 1$. For large loop gain ($L \gg 1$), $Z_{in}(0) \approx -1/(g_{m1}g_{m2}r_{O1})$; if additionally $R_S g_{m1}g_{m2}r_{O1} \gg 1$, the formal DC ratio approaches $+1/(g_{m2}R_S)$. At $r_{O2} + R_S(1 - L) = 0$ the DC equations are singular, and for $r_{O2} + R_S(1 - L) < 0$ the frequency-domain transfer denominator derived below has a negative constant term and a positive $s^2$ coefficient, giving a positive real (RHP) pole.

### Include the transistor capacitances

Take the substrates at AC ground. In saturation ($C_{GB}$ neglected), the device capacitances group into grounded shunts $C_X$, $C_Y$ and a floating bridge $C_F$ between X and $V_{out}$:

$$
C_X = C_{GS1} + C_{DB2}, \qquad C_F = C_{GD1} + C_{GD2}, \qquad C_Y = C_{DB1} + C_{GS2}.
$$

The shunt currents are $sC_X V_X$ and $sC_Y V_{out}$, and the bridge draws $sC_F(V_X - V_{out})$ from X (and the opposite current from $V_{out}$). Adding these to KCL at both nodes gives:

- Output node ($V_{out}$): $g_{m1}V_X + V_{out}/r_{O1} + sC_Y V_{out} + sC_F(V_{out} - V_X) = 0 \Rightarrow B V_{out} = N V_X$.
- Input node (X): $I_x = V_X/r_{O2} + g_{m2}V_{out} + sC_X V_X + sC_F(V_X - V_{out}) = P V_X + Q V_{out}$.

Here

$$
\begin{aligned}
N &= sC_F - g_{m1}, & B &= \frac{1}{r_{O1}} + s(C_Y + C_F),\\
P &= \frac{1}{r_{O2}} + s(C_X + C_F), & Q &= g_{m2} - sC_F.
\end{aligned}
$$

Eliminating $V_{out} = (N/B)V_X$ gives $B I_x = (PB + QN)V_X = D(s)V_X$, so $Z_{in}(s) = B/D$. Expanding $D(s) = PB + QN$ explicitly:

$$
\begin{aligned}
PB &= \left[\frac{1}{r_{O2}} + s(C_X + C_F)\right]\left[\frac{1}{r_{O1}} + s(C_Y + C_F)\right]\\
   &= \frac{1}{r_{O1}r_{O2}} + s\left(\frac{C_X + C_F}{r_{O1}} + \frac{C_Y + C_F}{r_{O2}}\right) + s^2(C_X C_Y + C_X C_F + C_Y C_F + C_F^2),\\
QN &= (g_{m2} - sC_F)(sC_F - g_{m1})\\
   &= -g_{m1}g_{m2} + s(g_{m1} + g_{m2})C_F - s^2 C_F^2.
\end{aligned}
$$

When $PB$ and $QN$ are added, $\pm s^2 C_F^2$ cancels identically. Defining $\Xi = C_X C_Y + C_X C_F + C_Y C_F$, we obtain

$$
D(s) = \left(\frac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\frac{C_X + C_F}{r_{O1}} + \frac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi.
$$

Therefore the input impedance is

$$
Z_{in}(s) = \frac{\dfrac{1}{r_{O1}} + s(C_Y + C_F)}{\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right) + s\left[\dfrac{C_X + C_F}{r_{O1}} + \dfrac{C_Y + C_F}{r_{O2}} + (g_{m1} + g_{m2})C_F\right] + s^2 \Xi}.
$$

Substituting $I_x = (D/B)V_X$ and $V_X = (B/N)V_{out}$ into $V_{in} = V_X + R_S I_x$ gives $(B + R_S D)V_{out} = N V_{in}$. Expanding the transfer denominator:

$$
B(s) + R_S D(s) = \left[\frac{1}{r_{O1}} + R_S\!\left(\frac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \frac{R_S}{r_{O2}}\right) + R_S\!\left(\frac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi.
$$

Hence

$$
H(s) = \frac{V_{out}}{V_{in}}(s) = \frac{sC_F - g_{m1}}{\left[\dfrac{1}{r_{O1}} + R_S\!\left(\dfrac{1}{r_{O1}r_{O2}} - g_{m1}g_{m2}\right)\right] + s\left[(C_Y + C_F)\!\left(1 + \dfrac{R_S}{r_{O2}}\right) + R_S\!\left(\dfrac{C_X + C_F}{r_{O1}} + (g_{m1} + g_{m2})C_F\right)\right] + s^2 R_S \Xi}.
$$

### Limiting checks

- DC limit ($s = 0$): Evaluating $Z_{in}(0)$ and $H(0)$ directly recovers $r_{O2}/(1 - g_{m1}r_{O1}g_{m2}r_{O2})$ and $-g_{m1}r_{O1}r_{O2}/[r_{O2} + R_S(1 - g_{m1}r_{O1}g_{m2}r_{O2})]$.
- High-frequency limit ($s \to \infty$): $Z_{in}(s) \to \dfrac{C_Y + C_F}{s\Xi} = \dfrac{1}{s\big[C_X + C_Y C_F/(C_Y + C_F)\big]}$, matching the purely capacitive network seen from X.
