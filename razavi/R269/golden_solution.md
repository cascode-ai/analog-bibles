# Golden Solution - R269

## Reference answer

In Fig. 5.60(c), the positive plate of $C_1$ connects to $Y$ and the negative plate connects along the common-gate line to $G$ (gate of $M_1$ and gate-drain of $M_2$), with $V_Y(0) - V_G(0) = V_{DD}$ and all NMOS substrates grounded. Neglecting device parasitics relative to $C_1$, supernode and node KCL give

$$
I_{D1} + I_{D2} = I_{\mathrm{REF}}, \qquad I_{D3} = I_{D1}, \qquad C_1\frac{d(V_Y - V_G)}{dt} = -I_{D1}.
$$

Let $\beta = \mu_n C_{ox}(W/L)$, $\Delta V_{1/2} = \sqrt{I_{\mathrm{REF}}/\beta}$, and $V_{TH3}(V_X) = V_{TH0} + \gamma\left(\sqrt{2\Phi_F + V_X} - \sqrt{2\Phi_F}\right)$ with $V_{TH0} = 0.7\ \mathrm{V}$, $\gamma = 0.45\ \mathrm{V}^{1/2}$, $2\Phi_F = 0.9\ \mathrm{V}$, $V_{DD} = 3\ \mathrm{V}$, and $\lambda \approx 0$.

For normal cascode bias $V_b \ge 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$:

- Stage 1 ($0 \le t \le t_1$, $M_1$, $M_2$, $M_3$ saturated): $I_{D1} = I_{D2} = I_{D3} = I_{\mathrm{REF}}/2$ and $V_G = V_{TH0} + \Delta V_{1/2}$. Node $X$ stays flat at $V_{X0}$ from $V_{X0} + V_{TH3}(V_{X0}) = V_b - \Delta V_{1/2}$ (or $V_b - V_{TH0} - \Delta V_{1/2}$ if $\gamma = 0$), while $V_Y$ ramps linearly until $M_3$ enters triode at $V_Y(t_1) = V_{X0} + \Delta V_{1/2}$:

$$
V_Y(t) = V_{DD} + V_{TH0} + \Delta V_{1/2} - \frac{I_{\mathrm{REF}}}{2C_1}\,t, \qquad t_1 = \frac{2C_1(V_{DD} + V_{TH0} - V_{X0})}{I_{\mathrm{REF}}}.
$$

- Stage 2 ($t_1 < t \le t_2$, $M_3$ in triode, $M_1$ saturated): $I_{D1} = I_{\mathrm{REF}}/2$ and $V_Y$'s slope $-I_{\mathrm{REF}}/(2C_1)$ remain unchanged; $V_X$ leaves $V_{X0}$ with $\dot{V}_X(t_1^+) = 0$ and bends concave downward until $M_1$ enters triode at $V_X(t_2) = \Delta V_{1/2}$ and $V_Y(t_2) = \Delta V_{1/2} + w_{32} - \sqrt{w_{32}^2 - \Delta V_{1/2}^2}$, where $w_{32} = V_b - \Delta V_{1/2} - V_{TH3}(\Delta V_{1/2})$.
- Stage 3 ($t > t_2$, $M_1$ and $M_3$ in triode): both $V_Y$ and $V_X$ turn smoothly concave upward ($C^1$ continuous at $t_2$) and decay monotonically to $0\ \mathrm{V}$ as $I_{D1} \to 0$ and $V_G \to V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$:

$$
V_Y(\infty) = V_X(\infty) = 0\ \mathrm{V}, \qquad \tau_{\mathrm{tail}} = C_1(2R_{1,\mathrm{on}} + R_{3,\mathrm{on}}), \qquad R_{1,\mathrm{on}} = \frac{1}{\sqrt{2\beta I_{\mathrm{REF}}}}, \quad R_{3,\mathrm{on}} = \frac{1}{\beta(V_b - V_{TH0})}.
$$

- Other $V_b$ ranges: if $V_{TH0} < V_b < 2\Delta V_{1/2} + V_{TH3}(\Delta V_{1/2})$, $M_1$ starts in triode with constant $0 < I_0 < I_{\mathrm{REF}}/2$ ($V_X$ flat, $V_Y$ slope $-I_0/C_1$) before both decay to $0\ \mathrm{V}$; if $V_b \le V_{TH0}$, $M_3$ stays off, $V_X(t) = 0\ \mathrm{V}$, and $V_Y(t) = V_{DD} + V_{TH0} + \sqrt{2I_{\mathrm{REF}}/\beta}$.
- Plotted example ($I_{\mathrm{REF}} = 100\ \mu\mathrm{A}$, $\beta = 0.625\ \mathrm{mA/V^2}$, $V_b = 2.5\ \mathrm{V}$, $C_1 = 1\ \mathrm{pF}$): $V_Y(0^+) = 4.10\ \mathrm{V}$, $V_{X0} = 1.18\ \mathrm{V}$, slope $-0.050\ \mathrm{V/ns}$, $t_1 = 50.4\ \mathrm{ns}$ ($V_Y = 1.58\ \mathrm{V}$), $t_2 = 72.8\ \mathrm{ns}$ ($V_Y = 0.46\ \mathrm{V}$, $V_X = 0.40\ \mathrm{V}$), $\tau_{\mathrm{tail}} = 6.55\ \mathrm{ns}$, and $V_Y(\infty) = V_X(\infty) = 0\ \mathrm{V}$.

![Sketch of node voltages V_X and V_Y vs. time](/q/R269/solution-waveforms.svg)

## Grading notes

+2: Identifies $C_1$ between $Y$ and the common gate $G$ with grounded substrates, uses $I_{D1} + I_{D2} = I_{\mathrm{REF}}$ and $I_{D3} = I_{D1}$, and for normal cascode bias obtains $I_{D1} = I_{\mathrm{REF}}/2$, $V_Y(0^+) = V_{DD} + V_{TH0} + \sqrt{I_{\mathrm{REF}}/\beta}$, linear ramp of $V_Y$ at $-I_{\mathrm{REF}}/(2C_1)$ with constant $V_X$ until $M_3$ enters triode, and smooth triode decay of both $V_X$ and $V_Y$ to $0\ \mathrm{V}$. Accept qualitative symbolic sketches, neglecting $\gamma$ on $M_3$, or small $\lambda$ tilt; low-$V_b$ and $V_b \le V_{TH0}$ branches are optional.
+1: Correct common-gate KCL and initial $-I_{\mathrm{REF}}/(2C_1)$ ramp or current split, but misses a triode transition or gives an incomplete initial or final level.
0: States only $V_Y(0) - V_G(0) = V_{DD}$ without deriving currents, waveform trends, or final levels.
−2: Violates KCL for the common-gate topology, such as treating the bottom plate of $C_1$ as grounded, holding $V_Y$ constant while $M_3$ conducts, or driving $V_Y$ and $V_X$ continuously negative below $0\ \mathrm{V}$.
