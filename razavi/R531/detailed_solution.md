# Detailed solution - R531

**Approach.** Measure the time constant of the exponential settling tail in [Fig. 1](b) from how rapidly the remaining error decays. Predict the closed-loop time constant from the op amp data using the single-pole closed-loop bandwidth $(1 + \beta A_0)f_{p1}$, refine the actual loop gain from the measured steady-state output value, and compare the two.

### Step 1 — What the waveforms show

After the $25\ \mathrm{mV}$ differential input step at $t = 0$, the differential output jumps rapidly (within about $0.5\ \mathrm{ns}$) to about $60\text{–}63\ \mathrm{mV}$, then approaches its final value $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$ along a smooth exponential, settling within about $10\ \mathrm{ns}$; the falling edge at $t = 20\ \mathrm{ns}$ mirrors this behavior (and shows a tiny upward kick above $100\ \mathrm{mV}$ right at $t = 20\ \mathrm{ns}$ from opposite-polarity capacitive feedthrough). The final value is close to the ideal $25\ \mathrm{mV} \times C_1/C_2 = 25 \times 4 = 100\ \mathrm{mV}$. Settling accuracy is governed by the slow exponential tail, whose time constant $\tau$ we extract below.

### Step 2 — Time constant from the close-up

Along a single exponential tail, the remaining error is $e(t) = V_{\mathrm{final}} - V_{\mathrm{out}}(t) = e_0\,e^{-t/\tau}$, so $\ln e(t)$ falls linearly with slope $-1/\tau$. Readings from [Fig. 1](b), using the given $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$:

| $t\ (\mathrm{ns})$ | $V_{\mathrm{out}}\ (\mathrm{mV})$ | $e\ (\mathrm{mV})$ | $\ln(e / 1\ \mathrm{mV})$ |
|---|---|---|---|
| $5.0$ | $96.96$ | $1.86$ | $0.62$ |
| $6.0$ | $97.89$ | $0.93$ | $-0.07$ |
| $7.0$ | $98.35$ | $0.47$ | $-0.76$ |
| $8.0$ | $98.59$ | $0.23$ | $-1.47$ |
| $9.0$ | $98.71$ | $0.11$ | $-2.21$ |

The error halves roughly every nanosecond ($1.86 \to 0.93 \to 0.47 \to 0.23 \to 0.11$). Between $5.0$ and $9.0\ \mathrm{ns}$ (retaining unrounded logarithms $\ln 1.86 = 0.621$, $\ln 0.11 = -2.207$),

$$\frac{-2.207 - 0.621}{9.0 - 5.0}\ \mathrm{ns}^{-1} = -0.707\ \mathrm{ns}^{-1}
\quad\Longrightarrow\quad
\tau = \frac{1}{0.707\ \mathrm{ns}^{-1}} \approx 1.41\ \mathrm{ns}.$$

**Two-point gridline check.** Reading directly where the curve crosses the horizontal gridlines in [Fig. 1](b) avoids sensitivity to the tiny error near $9\ \mathrm{ns}$: $V_{\mathrm{out}} = 97.00\ \mathrm{mV}$ ($e = 1.82\ \mathrm{mV}$) at $t \approx 5.03\ \mathrm{ns}$, and $V_{\mathrm{out}} = 98.50\ \mathrm{mV}$ ($e = 0.32\ \mathrm{mV}$) at $t \approx 7.56\ \mathrm{ns}$:

$$\tau = \frac{7.56 - 5.03}{\ln(1.82 / 0.32)}\ \mathrm{ns} = \frac{2.53}{\ln 5.69}\ \mathrm{ns} = \frac{2.53}{1.74}\ \mathrm{ns} \approx 1.45\ \mathrm{ns}.$$

**Settling-time check.** The $1\%$ error band ($0.99 \times 98.82 = 97.83\ \mathrm{mV}$) is crossed at $t \approx 5.92\ \mathrm{ns}$. For a pure single-pole step starting from $0$, $1\%$ settling takes $\ln 100 \approx 4.61$ time constants, giving $\tau \approx 5.92 / 4.61 \approx 1.29\ \mathrm{ns}$ ($\approx 1.3\ \mathrm{ns}$). This is slightly low because the fast initial jump has already removed part of the error (extrapolating the slow exponential back to $t = 0$ gives $e_0 \approx 60\ \mathrm{mV}$ rather than $98.82\ \mathrm{mV}$, so $1.45\ \mathrm{ns} \times \ln(60/0.99) \approx 5.95\ \mathrm{ns}$).

**Observed:** $\tau_{\mathrm{obs}} \approx 1.4\text{–}1.45\ \mathrm{ns}$, i.e., a closed-loop bandwidth

$$f_{-3\mathrm{dB,obs}} = \frac{1}{2\pi\tau_{\mathrm{obs}}} = \frac{1}{2\pi \times (1.41\text{–}1.45\ \mathrm{ns})} \approx 110\text{–}113\ \mathrm{MHz}.$$

### Step 3 — Feedback factor of the capacitive amplifier

By differential symmetry, analyze the odd-mode half circuit. With the input grounded to compute the return ratio, the op amp output drives its inverting input through the capacitive divider formed by $C_2$ and $C_1 + C_{in}$:

$$\beta = \frac{C_2}{C_1 + C_2 + C_{in}} = \frac{0.25\ \mathrm{pF}}{1 + 0.25 + 0.05\ \mathrm{pF}} = \frac{0.25}{1.30} = \frac{5}{26} \approx 0.1923.$$

The corresponding noise gain is $1/\beta = 5.2$, whereas the ideal closed-loop signal gain is $C_1/C_2 = 4$.

### Step 4 — Predicted time constant from $f_{p1} = 1.7\ \mathrm{MHz}$

For a single-dominant-pole op amp $A(s) = A_0 / (1 + s/\omega_{p1})$ in a negative feedback loop with feedback factor $\beta$, the closed-loop pole lies at $(1 + \beta A_0)f_{p1}$. Using the design gain $A_0 = 500$ and unrounded $\beta = 5/26$:

$$
\begin{aligned}
\beta A_0 &= \frac{5}{26} \times 500 = 96.15,\\
f_{-3\mathrm{dB,pred}} &= (1 + 96.15) \times 1.7\ \mathrm{MHz} = 165.2\ \mathrm{MHz} \approx 165\ \mathrm{MHz},\\
\tau_{\mathrm{pred}} &= \frac{1}{2\pi \times 165.2\ \mathrm{MHz}} = 0.964\ \mathrm{ns} \approx 0.96\ \mathrm{ns}.
\end{aligned}
$$

(Dropping the "$1 +$" and using $\beta A_0 f_{p1}$ gives $163.5\ \mathrm{MHz}$ and $0.97\ \mathrm{ns}$.)

### Step 5 — Refine the loop gain from the final value

With finite open-loop DC gain $A_0$ (neglecting output loading at DC, since the feedback network is purely capacitive), the closed-loop DC gain is

$$\frac{V_{\mathrm{out}}}{V_{\mathrm{in}}} = \frac{C_1}{C_2} \cdot \frac{1}{1 + \dfrac{1}{\beta A_0}}.$$

Equivalently, the exact fractional gain error is $\varepsilon = 1 - \dfrac{V_{\mathrm{final}}}{V_{\mathrm{ideal}}} = \dfrac{1}{1 + \beta A_0}$. From the measured $V_{\mathrm{final}} = 98.82\ \mathrm{mV}$ against the ideal $100\ \mathrm{mV}$:

$$\varepsilon = 1 - \frac{98.82}{100} = 0.0118 = 1.18\%
\quad\Longrightarrow\quad
1 + \beta A_0 = \frac{1}{0.0118} = 84.75,\qquad \beta A_0 = 83.75.$$

The actual open-loop DC gain is therefore $A_0 = 83.75 / (5/26) \approx 435$ (a bit below the design target of $500$; using the approximate relation $\varepsilon \approx 1/(\beta A_0)$ gives $\beta A_0 \approx 84.75$ and $A_0 \approx 441$), which yields

$$f_{-3\mathrm{dB,pred}} = 84.75 \times 1.7\ \mathrm{MHz} = 144.1\ \mathrm{MHz} \approx 144\ \mathrm{MHz},\qquad \tau_{\mathrm{pred}} = \frac{1}{2\pi \times 144.1\ \mathrm{MHz}} = 1.105\ \mathrm{ns} \approx 1.10\ \mathrm{ns}.$$

### Step 6 — Comparison and interpretation

| Case | Closed-loop bandwidth | $\tau$ |
|---|---|---|
| Predicted, $A_0 = 500$, $f_{p1} = 1.7\ \mathrm{MHz}$ | $165\ \mathrm{MHz}$ | $0.96\ \mathrm{ns}$ |
| Predicted, $A_0 \approx 435$ (from final value) | $144\ \mathrm{MHz}$ | $1.10\ \mathrm{ns}$ |
| Observed ([Fig. 1](b)) | $\approx 110\text{–}113\ \mathrm{MHz}$ | $\approx 1.41\text{–}1.45\ \mathrm{ns}$ |

The two agree in **order of magnitude**, but not closely: the amplifier settles about $30\text{–}50\%$ more slowly than predicted (about $1.46\text{–}1.50\times$ slower relative to $A_0 = 500$, or $1.28\text{–}1.31\times$ slower relative to the refined $A_0 \approx 435$). Working backward, the observed bandwidth implies an effective dominant pole

$$f_{p1,\mathrm{eff}} = \frac{f_{-3\mathrm{dB,obs}}}{1 + \beta A_0} \approx \frac{110\text{–}113\ \mathrm{MHz}}{84.75\ \text{to}\ 97.15} \approx 1.13\text{–}1.33\ \mathrm{MHz} \quad (\approx 1.1\text{–}1.3\ \mathrm{MHz}),$$

rather than $1.7\ \mathrm{MHz}$. Plausible physical causes:
- The $1.7\ \mathrm{MHz}$ value was itself only an estimate (e.g., obtained by scaling $C_C$); the actual open-loop dominant pole may be lower.
- The actual open-loop DC gain is lower than $500$ ($A_0 \approx 435$, Step 5), which already increases $\tau_{\mathrm{pred}}$ from $0.96\ \mathrm{ns}$ to $1.10\ \mathrm{ns}$.
- The feedback network ($C_2$ in series with $C_1 + C_{in}$) presents an extra load $C_{\mathrm{fb}} = C_2(C_1 + C_{in})/(C_1 + C_2 + C_{in}) \approx 0.20\ \mathrm{pF}$ in parallel with the $1\ \mathrm{pF}$ load. While this barely changes the Miller-multiplied dominant pole $f_{p1}$, it lowers the nondominant output pole $f_{p2}$ by $\sim 17\text{–}20\%$ and perturbs its cancellation by $R_z$–$C_C$.
- The closed-loop response is not a pure single pole: the fast initial jump to about $60\text{–}63\ \mathrm{mV}$ arises from the $R_z$–$C_C$ left-half-plane zero and the nondominant pole, and imperfect pole–zero cancellation shifts the slow closed-loop pole away from $(1 + \beta A_0)f_{p1}$. (By contrast, direct capacitive feedthrough through $C_1$ and $C_2$ is only $\Delta V_{\mathrm{ft}} = -25\ \mathrm{mV} \times C_1 C_2 / [(C_1 + C_{in})(C_2 + C_L) + C_2 C_L] \approx -4.0\ \mathrm{mV}$—small and opposite in polarity to the settled output, visible as the tiny positive spike at the $t = 20\ \mathrm{ns}$ falling edge.)

### Result

From the exponential tail in [Fig. 1](b), the remaining error $98.82\ \mathrm{mV} - V_{\mathrm{out}}(t)$ halves roughly every nanosecond ($1.86\ \mathrm{mV}$ at $5.0\ \mathrm{ns}$ to $0.11\ \mathrm{mV}$ at $9.0\ \mathrm{ns}$; gridline crossings $97.00\ \mathrm{mV}$ at $5.03\ \mathrm{ns}$ and $98.50\ \mathrm{mV}$ at $7.56\ \mathrm{ns}$), giving an observed closed-loop time constant **$\tau_{\mathrm{obs}} \approx 1.4\text{–}1.5\ \mathrm{ns}$** (specifically $1.41\text{–}1.45\ \mathrm{ns}$, bandwidth $\approx 110\text{–}113\ \mathrm{MHz}$; $1\%$ settling at $\approx 5.9\ \mathrm{ns}$).

The single-pole prediction uses $\beta = C_2/(C_1 + C_2 + C_{in}) = 0.25/1.30 \approx 0.1923$ and bandwidth $(1 + \beta A_0)f_{p1} \approx 97.2 \times 1.7\ \mathrm{MHz} \approx 165\ \mathrm{MHz}$, i.e., **$\tau_{\mathrm{pred}} \approx 0.96\ \mathrm{ns}$** ($\approx 1.0\ \mathrm{ns}$). Using the actual loop gain inferred from the $1.18\%$ steady-state gain error ($1 + \beta A_0 = 84.75$, $A_0 \approx 435$) gives $144\ \mathrm{MHz}$ and **$\tau_{\mathrm{pred}} \approx 1.10\ \mathrm{ns}$**.

The agreement is only **rough**: the amplifier settles about $30\text{–}50\%$ (roughly $40\%$) more slowly than predicted, as if the dominant pole were nearer $1.1\text{–}1.3\ \mathrm{MHz}$ than $1.7\ \mathrm{MHz}$. The $1.7\ \mathrm{MHz}$ estimate itself, the lower actual gain, the extra capacitive loading by the feedback network on the nondominant pole, and imperfect pole–zero cancellation by $R_z$–$C_C$ (which also produces the fast initial jump) all contribute.

**Common mistake.** Comparing $\tau$ directly with the open-loop time constant $1/(2\pi \times 1.7\ \mathrm{MHz}) \approx 94\ \mathrm{ns}$ and concluding that the waveform disagrees by a factor of $100$. Negative feedback multiplies the bandwidth by $1 + \beta A_0 \approx 85\text{–}97$.

**Common mistake.** Using $\beta = 1$ or $\beta = C_1/C_2 = 4$. The output feeds back through the divider $C_2/(C_1 + C_2 + C_{in}) \approx 0.192$; $1/\beta = 5.2$ is the noise gain, while the signal gain is $C_1/C_2 = 4$.

**Common mistake.** Reading $\tau$ from the fast initial jump (about $0.3\text{–}0.4\ \mathrm{ns}$). That jump covers only the first $\sim 60\%$ of the step; settling accuracy is governed by the slow exponential tail that follows.
