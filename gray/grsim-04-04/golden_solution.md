# Golden Solution - grsim-04-04

## Reference answer

- **Analytical expression for $R_o$:** In the small-signal equivalent circuit, the ideal dc source $I_{IN}$ is an open circuit, leaving $R_1$ from the upper base node $n$ ($Q_2$, $Q_4$) to ac ground. Let $f = R_1/(R_1 + r_d)$ be the fraction of $Q_2$'s base-current variation that flows down through the diode stack $Q_4$–$Q_3$ (small-signal resistance $r_d \approx 1/g_{m4} + 1/g_{m3} \approx 2/g_m$) rather than through $R_1$. That current is mirrored by $Q_3$–$Q_1$ into $Q_2$'s emitter. Since $r_{\pi 2}/r_{o1} = \beta_0 V_T/V_A = 0.04 \ll 1$, neglecting the small shunt current in $r_{o1}$ gives $i_{e2} = f\,i_t/(1 + f)$ and $i_{b2} = -i_t/(1 + f)$, hence
  $$R_o \approx r_{o2}\left(1 + \frac{\beta_0}{1 + f}\right) \approx \frac{\beta_0 r_{o2}}{1 + f}, \qquad f = \frac{R_1}{R_1 + r_d}$$
  (retaining $r_{o1}$ replaces $1 + f$ in the denominator by $1 + f + (r_{\pi 2} + R_1 \parallel r_d)/r_{o1}$, about a $2\%$ correction).
  For $R_1 \to \infty$, $f \to 1$ and $R_o \to \beta_0 r_{o2}/2$; for $R_1 \to 0$, $f \to 0$ and $R_o \to \beta_0 r_{o2}$ (more precisely $r_{o2}[1 + g_{m2}(r_{\pi 2}\parallel r_{o1})]$).

- **Numerical bias and $R_o$ ($V_{CC} = 5\ \mathrm{V}$, $I_{IN} = 0$, $R_1 = 10\ \mathrm{k\Omega}$, $V_T = 26\ \mathrm{mV}$):**
  $$V_{BE} \approx V_T\ln\frac{0.37\ \mathrm{mA}}{5\times10^{-15}\ \mathrm{A}} = 0.651\ \mathrm{V}, \qquad I_{IN} = \frac{5 - 2V_{BE}}{10\ \mathrm{k\Omega}} = 0.370\ \mathrm{mA}.$$
  With finite $\beta_F = 200$,
  $$I_{OUT} = I_{IN}\left(1 - \frac{4\beta_F + 2}{\beta_F^2 + 4\beta_F + 2}\right) = 0.370\ \mathrm{mA}\,(1 - 0.0197) = 0.363\ \mathrm{mA}.$$
  Thus $r_{o2} = V_A/I_{OUT} = 358\ \mathrm{k\Omega}$, $r_d \approx 2(26\ \mathrm{mV}/0.37\ \mathrm{mA}) = 140\ \Omega$, $f = 10/10.14 = 0.986$, and
  $$R_o = 358\ \mathrm{k\Omega}\left(1 + \frac{200}{1.986}\right) = 36.4\ \mathrm{M\Omega} \approx \frac{\beta_0 r_{o2}}{2}$$
  (retaining $r_{o1}$ gives $35.8\ \mathrm{M\Omega}$).

- **Minimum $V_{OUT}$ before $R_o$ decreases substantially:**
  - *Hard-saturation / DC $I_{OUT}$ knee estimate:* $Q_2$'s emitter sits at $V_{E2} = V_{CE1} \approx V_{BE} \approx 0.65\ \mathrm{V}$ (base at $2V_{BE} \approx 1.30\ \mathrm{V}$), so $Q_2$ enters hard saturation below $V_{OUT(\min)} = V_{CE1} + V_{CE2(\mathrm{sat})} \approx 0.65 + 0.20 = 0.85\text{–}0.9\ \mathrm{V}$.
  - *Onset of $R_o$ roll-off (verified by SPICE):* Because $R_o \approx 37\ \mathrm{M\Omega}$ corresponds to only $27\ \mathrm{nS}$, slight forward bias of $Q_2$'s base–collector junction ($V_{BC2} \approx 0.25\text{–}0.30\ \mathrm{V}$, well before hard saturation) already shunts $R_o$. In ngspice (default $\beta_R = 1$, $27\ ^\circ\mathrm{C}$), $R_o$ begins dropping substantially below $V_{OUT} \approx 1.05\text{–}1.1\ \mathrm{V}$ ($34.9\ \mathrm{M\Omega}$ at $1.10\ \mathrm{V}$, $30.5\ \mathrm{M\Omega}$ at $1.05\ \mathrm{V}$), falls to $50\%$ at $1.01\ \mathrm{V}$ ($16.3\ \mathrm{M\Omega}$ at $1.00\ \mathrm{V}$), and collapses to $0.62\ \mathrm{M\Omega}$ at $0.90\ \mathrm{V}$ and $91\ \mathrm{k\Omega}$ at $0.85\ \mathrm{V}$ (even though DC $I_{OUT}$ stays within $0.1\%$ of its $3\ \mathrm{V}$ plateau down to $0.85\ \mathrm{V}$).

- **$\beta_F$ sensitivity ($\beta_F: 200 \to 100$, i.e., $-50\%$):** The finite-$\beta_F$ error changes from $-1.97\%$ to $-3.87\%$, so hand-calculated $I_{OUT}$ drops from $0.363\ \mathrm{mA}$ to $0.356\ \mathrm{mA}$ ($\approx -1.9\%$) and $R_o$ halves from $36.4\ \mathrm{M\Omega}$ to $18.8\ \mathrm{M\Omega}$.

- **SPICE verification and $I_{OUT}$–$V_{OUT}$ characteristic (ngspice, $27\ ^\circ\mathrm{C}$):**
  At $V_{OUT} = 3\ \mathrm{V}$, $I_{OUT} = 0.3634\ \mathrm{mA}$ and $R_o = 36.8\ \mathrm{M\Omega}$ for $\beta_F = 200$; for $\beta_F = 100$, $I_{OUT} = 0.3564\ \mathrm{mA}$ ($-1.91\%$) and $R_o = 19.2\ \mathrm{M\Omega}$.
  In the large-signal $I_{OUT}$–$V_{OUT}$ sweep ($0$ to $5\ \mathrm{V}$), at $V_{OUT} = 0$, $Q_2$'s base–collector junction is forward biased ($V_n \approx 0.65\ \mathrm{V}$), keeping $Q_1, Q_3, Q_4$ virtually cut off while $R_1$'s current $(5 - 0.65)\ \mathrm{V}/10\ \mathrm{k\Omega} \approx 0.435\ \mathrm{mA}$ flows out of the output terminal ($I_{OUT} = -0.435\ \mathrm{mA}$). As $V_{OUT}$ rises, $Q_1, Q_3, Q_4$ turn on while $Q_2$ remains saturated; $I_{OUT}$ rises steeply, crosses zero at $0.63\ \mathrm{V}$, reaches its DC knee at $0.85\ \mathrm{V}$, and stays nearly flat at $0.363\ \mathrm{mA}$ above the knee (slope $1/36.8\ \mathrm{M\Omega} \approx 0.027\ \mu\mathrm{A/V}$ in the active region above $\approx 1.1\ \mathrm{V}$).

![ngspice IOUT–VOUT characteristic of the bipolar cascode current mirror for BF = 200 and BF = 100](/q/grsim-04-04/solution-iv.svg)

## Grading notes

- **Analytical $R_o$ expression:** A full-credit derivation obtains $R_o \approx r_{o2}[1 + \beta_0/(1 + f)]$ (or equivalent exact form with finite $r_{o1}$) where $f = R_1/(R_1 + r_d)$ and $r_d \approx 2/g_m$, showing that $R_o \to \beta_0 r_o/2$ for $R_1 \gg r_d$ and $R_o \to \beta_0 r_o$ (or $r_{o2}[1 + g_{m2}(r_{\pi 2}\parallel r_{o1})]$) as $R_1 \to 0$.
- **Numerical $R_o$ and minimum $V_{OUT}$:** Give $I_{OUT} \approx 0.36\text{–}0.37\ \mathrm{mA}$ and $R_o \approx 33\text{–}40\ \mathrm{M\Omega}$ for the stated bias. Accept the standard saturation estimate $V_{OUT(\min)} \approx V_{BE} + V_{CE(\mathrm{sat})} \approx 0.85\text{–}0.9\ \mathrm{V}$ (DC $I_{OUT}$ knee) as well as the soft-saturation / $R_o$-roll-off estimate $\approx 1.0\text{–}1.1\ \mathrm{V}$ (where $Q_2$'s BC junction begins shunting $R_o$ in SPICE).
- **SPICE verification, $\beta_F$ sensitivity, and $I_{OUT}$–$V_{OUT}$ plot:** A correct simulation shows $I_{OUT} \approx 0.363\ \mathrm{mA}$ at $\beta_F = 200$, a $-50\%$ change in $\beta_F$ lowering $I_{OUT}$ by roughly $2\%$ ($\approx -1.9\%$, to $0.356\ \mathrm{mA}$) and halving $R_o$, a flat DC plateau above $\approx 0.85\text{–}0.9\ \mathrm{V}$ with small-signal $R_o$ in the tens of $\mathrm{M\Omega}$ (within $\pm 15\%$ of the hand value) once $V_{OUT} \gtrsim 1.05\text{–}1.1\ \mathrm{V}$, zero crossing near $0.63\ \mathrm{V}$, and reverse output current $\approx -0.435\ \mathrm{mA}$ at $V_{OUT} = 0$.
- **Principal errors:** Claiming $R_o = \beta_0 r_o$ for large $R_1$ or $R_o \approx r_o$ is wrong.
