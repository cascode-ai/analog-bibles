# Detailed solution - G372

Because the input is a Norton current source $i_s$ in parallel with $R_S$, it is most direct to refer all noise sources to an equivalent noise current in parallel with $i_s$ at the emitter of $Q_1$. Both transistors are assumed to operate in the forward-active region with $r_{b1} = r_{b2} = 0$, negligible Early effect ($r_{o1}, r_{o2} \to \infty$), and no flicker noise or capacitive effects. A common-base (CB) input stage has the same equivalent input noise generators as a common-emitter (CE) stage, but its current gain from emitter to collector is only $\approx 1$, so every noise current at $Q_1$'s collector node—the 5-kΩ load resistor $R_L$ and the following CE stage $Q_2$—refers to the input almost unattenuated.

### Step 1 — Small-signal parameters and CB input noise generators of $Q_1$

At $I_{C1} = I_{C2} = 1\ \mathrm{mA}$, $\beta_1 = \beta_2 = \beta = 100$, and $V_T = kT/q = 26\ \mathrm{mV}$:

$$
g_{m1} = g_{m2} = g_m = \frac{I_C}{V_T} = \frac{1\ \mathrm{mA}}{26\ \mathrm{mV}} \approx 38.46\ \mathrm{mS}\quad \left(\frac{1}{2g_m} = 13\ \Omega\right),
\qquad
I_{B1} = I_{B2} = I_B = \frac{I_C}{\beta} = 10\ \mu\mathrm{A},
$$

$$
\alpha = \frac{\beta}{\beta+1} = \frac{100}{101} \approx 0.9901,
\qquad
r_{\pi 1} = r_{\pi 2} = \frac{\beta}{g_m} = 2.6\ \mathrm{k\Omega},
\qquad
r_{e1} = \frac{\alpha}{g_{m1}} \approx 25.74\ \Omega.
$$

In the hybrid-$\pi$ noise model ($r_{b1} = 0$, $r_{o1} \to \infty$), $Q_1$ has two uncorrelated shot-noise current sources: base noise $i_{nb1}$ between base and emitter ($\overline{i_{nb1}^2}/\Delta f = 2qI_{B1}$) and collector noise $i_{nc1}$ between collector and emitter ($\overline{i_{nc1}^2}/\Delta f = 2qI_{C1}$). Referring them to the CB input port (emitter to grounded base):

- **Short-circuit input** ($v_{e1} = 0$): $v_{\pi 1} = 0$, so the collector noise current is simply $i_{nc1}$. Applying a series input voltage $v_{i1}$ at the emitter produces collector current $-g_{m1}v_{i1}$, giving $v_{i1} = -i_{nc1}/g_{m1}$:
  $$
  \frac{\overline{v_{i1}^2}}{\Delta f} = \frac{2qI_{C1}}{g_{m1}^2} \approx 4kT\,\frac{1}{2g_{m1}} = 4kT(13\ \Omega) = 2.158\times10^{-19}\ \mathrm{V^2/Hz} \approx 2.16\times10^{-19}\ \mathrm{V^2/Hz}.
  $$
  (Evaluating $2qI_{C1}/g_{m1}^2 = 2qV_T^2/I_{C1}$ directly gives $2.163\times10^{-19}\ \mathrm{V^2/Hz}$; the $0.24\%$ difference reflects only the rounded constants $4kT = 1.66\times10^{-20}\ \mathrm{V\cdot C}$ vs. $4qV_T = 1.664\times10^{-20}\ \mathrm{V\cdot C}$.)
- **Open-circuit input**: KCL at the emitter gives $v_{e1} = (i_{nb1} + i_{nc1})/(g_{m1}/\alpha_1)$, so the collector current is $-g_{m1}v_{e1} + i_{nc1} = -\alpha_1 i_{nb1} + (1 - \alpha_1)i_{nc1}$. Equating this to $-\alpha_1 i_{i1}$ and using $(1 - \alpha_1)/\alpha_1 = 1/\beta_1$ yields $i_{i1} = i_{nb1} - i_{nc1}/\beta_1$:
  $$
  \frac{\overline{i_{i1}^2}}{\Delta f} = 2q\left(I_{B1} + \frac{I_{C1}}{\beta_1^2}\right) = 2(1.6\times10^{-19})(10 + 0.1)\times10^{-6} = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.
  $$

Thus, with $r_b = 0$ and $r_o \to \infty$, the CB input noise PSDs are identical to those of the CE stage ($Q_2$ has $v_{i2} = i_{nc2}/g_{m2}$ and $i_{i2} = i_{nb2} + i_{nc2}/\beta_2$).

### Step 2 — Referring the collector-node noise to the input (unity-gain approximation)

In the standard textbook approximation ($\alpha_1 \approx 1$, $R_S \gg r_{e1}$, and neglecting $v_i$–$i_i$ correlation), the CB current gain from input to $Q_1$'s collector is $\approx 1$, so any noise current injected at $Q_1$'s collector node is reproduced by an equal noise current at the emitter input. Two sources act at the collector node ($R_L = 5\ \mathrm{k\Omega}$):

- Thermal noise of the 5-kΩ load resistor:
  $$
  \frac{\overline{i_{nL}^2}}{\Delta f} = \frac{4kT}{R_L} = \frac{1.66\times10^{-20}}{5\times10^3} = 3.32\times10^{-24}\ \mathrm{A^2/Hz}.
  $$
- Input noise current of the CE stage $Q_2$, flowing into the collector node:
  $$
  \frac{\overline{i_{i2}^2}}{\Delta f} = 2q\left(I_{B2} + \frac{I_{C2}}{\beta_2^2}\right) = 3.232\times10^{-24}\ \mathrm{A^2/Hz}.
  $$
  $Q_2$'s series input noise voltage across $R_L = 5\ \mathrm{k\Omega}$ produces only $\overline{v_{i2}^2}/(R_L^2\,\Delta f) = 2.158\times10^{-19}/(5\ \mathrm{k\Omega})^2 = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$ ($< 0.3\%$ of $4kT/R_S$), which is negligible in the uncorrelated approximation.

Summing the uncorrelated input-referred current noise PSDs gives

$$
\frac{\overline{i_i^2}}{\Delta f} = 2q(10 + 0.1 + 10 + 0.1)\ \mu\mathrm{A} + 3.32\times10^{-24}\ \mathrm{A^2/Hz}
= 6.464\times10^{-24} + 3.32\times10^{-24} = 9.784\times10^{-24}\ \mathrm{A^2/Hz}.
$$

### Step 3 — Noise figure at $R_S = 5\ \mathrm{k\Omega}$

The source resistor's thermal noise current PSD is

$$
\frac{\overline{i_{ns}^2}}{\Delta f} = \frac{4kT}{R_S} = \frac{1.66\times10^{-20}}{5\times10^3} = 3.32\times10^{-24}\ \mathrm{A^2/Hz}.
$$

Through $R_S$, $Q_1$'s input voltage generator contributes $\overline{v_{i1}^2}/(R_S^2\,\Delta f) = 2.158\times10^{-19}/(5\ \mathrm{k\Omega})^2 = 8.63\times10^{-27}\ \mathrm{A^2/Hz}$. Combining this with $\overline{i_i^2}/\Delta f$ gives $9.793\times10^{-24}\ \mathrm{A^2/Hz}$, so

$$
F = 1 + \frac{\overline{i_i^2} + \overline{v_{i1}^2}/R_S^2}{(4kT/R_S)\,\Delta f}
= 1 + \frac{9.793\times10^{-24}}{3.32\times10^{-24}} = 3.950 \approx 3.95,
\qquad
\mathrm{NF} = 10\log_{10}(3.950) = 5.97\ \mathrm{dB} \approx 6.0\ \mathrm{dB}.
$$

### Step 4 — Exact small-signal verification (finite $\alpha$, input division, and correlation)

Writing KCL directly in terms of the six uncorrelated physical noise sources ($i_{ns}, i_{nb1}, i_{nc1}, i_{nL}, i_{nb2}, i_{nc2}$) captures all second-order terms exactly. At $Q_1$'s emitter, the current transfer ratio from $i_s$ to $Q_1$'s collector is

$$
A_{i1} = \frac{i_{c1}}{i_s} = \alpha_1\frac{R_S}{R_S + r_{e1}} = \frac{1}{\frac{1}{\alpha_1} + \frac{1}{g_{m1}R_S}} = \frac{1}{1.01 + 0.0052} = \frac{1}{1.0152} \approx 0.9850,
\qquad
\frac{1}{A_{i1}^2} = 1.0306.
$$

Because $v_{i1}$ and $i_{i1}$ share the same source $i_{nc1}$ (and similarly $v_{i2}, i_{i2}$ share $i_{nc2}$), their contributions add coherently: $(1/\beta + 1/(g_m R))^2 (2qI_C) = (0.01 + 0.0052)^2(3.20\times10^{-22}) = 7.39\times10^{-26}\ \mathrm{A^2/Hz}$. Referring all six sources to $i_s$:

| Noise source | Input-referred PSD ($\mathrm{A^2/Hz}$) | Contribution to $F$ |
| --- | --- | --- |
| $R_S$ thermal ($i_{ns}$) | $3.320\times10^{-24}$ | $1.0000$ |
| $Q_1$ base shot ($i_{nb1}$) | $3.200\times10^{-24}$ | $0.9639$ |
| $Q_1$ collector shot ($i_{nc1}$, correlated $v_{i1}, i_{i1}$) | $7.39\times10^{-26}$ | $0.0223$ |
| $R_L = 5\ \mathrm{k\Omega}$ thermal ($i_{nL} / A_{i1}$) | $3.422\times10^{-24}$ | $1.0306$ |
| $Q_2$ base shot ($i_{nb2} / A_{i1}$) | $3.298\times10^{-24}$ | $0.9934$ |
| $Q_2$ collector shot ($i_{nc2}$, referred via $R_L$ and $A_{i1}$) | $7.62\times10^{-26}$ | $0.0230$ |
| **Total** | **$1.339\times10^{-23}$** | **$F = 4.033$ ($\mathrm{NF} = 6.06\ \mathrm{dB}$)** |

(Equivalently, Friis's formula with stage 1 consisting of $Q_1$ and $R_L$ gives $F_1 = 3.017$, $F_2 = 1.986$, $G_{\mathrm{av}1} = A_{i1}^2(R_L/R_S) = 0.9703$, and $F = F_1 + (F_2 - 1)/G_{\mathrm{av}1} = 4.033$.) Notice that including only $1/\alpha_1^2 = 1.0201$ and correlation without the emitter current divider $R_S/(R_S + r_{e1})$ would give $F = 4.012$ ($6.03\ \mathrm{dB}$); both effects together produce $F = 4.033$ ($6.06\ \mathrm{dB}$), within $0.09\ \mathrm{dB}$ of the standard approximation ($5.97\ \mathrm{dB}$).

### Step 5 — Interpretation

The two base shot-noise currents ($I_{B1}, I_{B2}$) and the 5-kΩ load resistor each contribute roughly as much input-referred noise as the source resistance $R_S$ itself, raising $F$ from $1$ to $\approx 4$ ($\approx 6\ \mathrm{dB}$). Unlike a common-emitter stage—whose current gain $\beta$ suppresses the noise of following stages—a common-base input stage offers no current gain ($A_{i1} < 1$), so the collector load and second stage dominate the excess noise figure.
