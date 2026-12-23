# Detailed solution - G108

The structure of the offset is the same as without the resistors. With $V_{CE3}=V_{CE4}$ and $V_{CE1}=V_{CE2}$, all four BJTs operate in the forward-active region and the Early effect cancels in both pairs. The input offset $V_{OS}=V_{BE1}-V_{BE2}$ has three parts: the npn $I_S$ mismatch, the current mismatch produced by the pnp mirror, and the systematic base-current term $2/\beta_F$. Only the mirror term changes. Emitter degeneration divides the pnp $I_S$ mismatch by $1+g_mR/\alpha_F$, but introduces the resistor and $\alpha_F$ mismatches with weight $(g_mR/\alpha_F)/(1+g_mR/\alpha_F)$. Determine the quiescent bias from KCL, linearize the mirror's KVL to evaluate the weights, and combine all terms in the worst-case direction.

### Step 1 — Bias values

Neglecting npn base currents and dc output load current ($I_{C2}=I_{C4}$), KCL at the $Q_3$ collector gives $I_{C1}=I_{C3}+I_{B3}+I_{B4}$. Adding $I_{C1}+I_{C2}=I_{\text{TAIL}}=100\ \mu\mathrm{A}$ yields the exact global KCL relation

$$
I_{E3}+I_{E4}=(I_{C3}+I_{B3})+(I_{C4}+I_{B4})=I_{C1}+I_{C2}=100\ \mu\mathrm{A}.
$$

At nominal symmetry ($I_{E3}=I_{E4}=I_E$), each pnp emitter carries $I_E=50\ \mu\mathrm{A}$, so each emitter resistor drops $I_ER=(50\ \mu\mathrm{A})(2\ \mathrm{k\Omega})=100\ \mathrm{mV}$. With $\alpha_F=\beta_F/(1+\beta_F)=15/16=0.9375$, the nominal pnp collector currents are $I_{C3}=I_{C4}=\alpha_FI_E=46.875\ \mu\mathrm{A}$ (and $I_{C1}=53.125\ \mu\mathrm{A}$, $I_{C2}=46.875\ \mu\mathrm{A}$), giving

$$
g_m=\frac{I_{C3}}{V_T}=\frac{46.875\ \mu\mathrm{A}}{26\ \mathrm{mV}}=1.80\ \mathrm{mA/V},\qquad
\frac{g_mR}{\alpha_F}=\frac{I_ER}{V_T}=\frac{100\ \mathrm{mV}}{26\ \mathrm{mV}}=3.846\approx 3.85 .
$$

(If one instead uses the common shortcut $I_C\approx 50\ \mu\mathrm{A}$, one obtains $g_mR/\alpha_F\approx 4.10$, which changes the final offset by only $0.01\ \mathrm{mV}$.)

### Step 2 — Mismatch of the degenerated mirror

$Q_3$ and $Q_4$ share the base node, and their emitters return to $+V_{\text{SUP}}$ through $R_3$ and $R_4$, so KVL gives

$$
\frac{I_{C3}}{\alpha_{F3}}R_3+V_T\ln\frac{I_{C3}}{I_{S3}}=\frac{I_{C4}}{\alpha_{F4}}R_4+V_T\ln\frac{I_{C4}}{I_{S4}} .
$$

Writing each quantity as its average plus a difference ($\Delta x=x_4-x_3$) and expanding to first order (noting $I_CR/(\alpha_FV_T)=g_mR/\alpha_F=I_ER/V_T$),

$$
\frac{\Delta I_C}{I_C}=\frac{1}{1+g_mR/\alpha_F}\frac{\Delta I_S}{I_S}+\frac{g_mR/\alpha_F}{1+g_mR/\alpha_F}\left(-\frac{\Delta R}{R}+\frac{\Delta\alpha_F}{\alpha_F}\right).
$$

The $\beta_F$ mismatch enters through $\alpha_F=\beta_F/(1+\beta_F)$: $\dfrac{\Delta\alpha_F}{\alpha_F}=\dfrac{1}{1+\beta_F}\dfrac{\Delta\beta_F}{\beta_F}=\dfrac{0.10}{16}=0.00625$.

### Step 3 — Worst-case mirror term

All three load mismatches take their worst-case magnitudes with signs that add (using unrounded $g_mR/\alpha_F=3.846$):

$$
\left|\frac{\Delta I_C}{I_C}\right|_{\text{load}}=\frac{0.05}{4.846}+\frac{3.846}{4.846}(0.005+0.00625)=0.0103+0.0089=0.0192 .
$$

Without the resistors this term was $0.05$. Degeneration cuts the $I_S$ part nearly fivefold, but the resistor and $\alpha_F$ mismatches add back almost as much again. (With the $I_C\approx 50\ \mu\mathrm{A}$ shortcut, $g_mR/\alpha_F=4.10$ gives $0.0098+0.0090=0.0188$.)

### Step 4 — Total offset

The other two terms are unchanged to first order. The npn pair contributes $\Delta I_{SN}/I_{SN}=0.05$. At the diode node, KCL gives $I_{C1}/I_{C2}=(I_{C3}/I_{C4})(1+1/\beta_{F3})+1/\beta_{F4}$; because the sum $1/\beta_{F3}+1/\beta_{F4}$ is symmetric in $\beta_{F3}$ and $\beta_{F4}$, the $\pm 10\%$ $\beta_F$ mismatch cancels out of the base-current term to first order, leaving $2/\beta_F=2/15=0.1333$ (or $\ln(1+2/\beta_F)=0.1252$):

$$
|V_{OS}|\approx V_T\left(0.05+0.0192+0.1333\right)=(26\ \mathrm{mV})(0.2026)=5.27\ \mathrm{mV}\approx 5.3\ \mathrm{mV}.
$$

Keeping the base-current term as $\ln(1+2/\beta_F)$ gives $(26\ \mathrm{mV})(0.1944)=5.05\ \mathrm{mV}$. Solving the nonlinear circuit equations exactly at the worst corner ($I_{S1}<I_{S2}$, $I_{S3}>I_{S4}$, $R_3<R_4$, $\beta_3>\beta_4$, where $V_{OS}>0$) gives $5.03\ \mathrm{mV}$. The offset falls only from about $6.1\ \mathrm{mV}$ to $5.0$–$5.3\ \mathrm{mV}$, because the dominant contribution, the $2/\beta_F$ base-current error of the low-$\beta_F$ pnp mirror ($3.3\ \mathrm{mV}$ exact from $V_T\ln(1+2/\beta_F)$, or $3.5\ \mathrm{mV}$ linearized), is not affected by emitter degeneration.
