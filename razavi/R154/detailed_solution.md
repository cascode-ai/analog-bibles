# Detailed solution - R154

**Approach:** Find the range over which each output may move (top: $V_{DD}$; bottom: one threshold below the input common-mode level, with body effect). The largest symmetric swing puts the output common-mode level in the middle of that range, which fixes $R_D$. The differential half circuit then determines the gain, including its sign.

### Step 1 — Limits of each output

In Fig. 4.11, $V_{in1}$ and $V_{in2}$ drive the gates of $M_1$ and $M_2$, respectively. The drain outputs are $X$ for $M_1$ and $Y$ for $M_2$, so $V_X=V_{DD}-R_DI_{D1}$ and $V_Y=V_{DD}-R_DI_{D2}$. The same limits apply on both sides.

- Top: $V_X \le V_{DD}$, reached when $I_{D1} = 0$; a resistive load needs no headroom of its own.
- Bottom: $M_1$ must remain saturated, $V_{DS1} \ge V_{GS1} - V_{TH1}$. With $V_{DS1} = V_X - V_P$ and $V_{GS1} = V_{in1} - V_P$:
$$V_X - V_P \ge V_{in1} - V_P - V_{TH1} \quad\Longrightarrow\quad V_X \ge V_{in1} - V_{TH1} \approx V_{in,CM} - V_{TH1},$$
under the standard small-input-swing approximation illustrated in Fig. 4.11. For this swing estimate, use the quiescent threshold in the saturation bound. The estimate treats the input excursion and the associated variation in $V_P$ and $V_{TH1}$ as small when evaluating that bound.

### Step 2 — Overdrive, tail-node voltage and threshold (body effect)

With matched devices at the quiescent point, $I_D=I_{SS}/2$. Use the saturation square law $I_D=\beta V_{ov}^2/2$, where $\beta=\mu_nC_{ox}(W/L)$ and $V_{ov}=V_{GS}-V_{TH}$. The DC calculation neglects channel-length modulation. From Table 2.1 ($\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$, so $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$.

Each input device carries $I_{SS}/2 = 0.25$ mA, and $\mu_nC_{ox}(W/L) = (134\ \mu\mathrm{A/V^2})(50/0.5) = 13.4\ \mathrm{mA/V^2}$:

$$V_{ov1} = \sqrt{\frac{2I_{D1}}{\mu_nC_{ox}(W/L)}} = \sqrt{\frac{2(0.25\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.193\ \mathrm{V}.$$

Assuming standard grounded NMOS bulks, at the quiescent point $V_{SB1}=V_P$ and the gate-source voltage is $V_{in,CM}-V_P$. Thus

$$
\begin{aligned}
V_P&=V_{in,CM}-V_{TH1}-V_{ov1},\\
V_{TH1}&=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right).
\end{aligned}
$$

Iterating from $V_P = 0.25$ V:

$$
\begin{aligned}
V_{TH1} &= 0.7 + 0.45\left(\sqrt{1.15} - 0.9487\right) = 0.7557\ \mathrm{V} &&\Rightarrow\; V_P = 1.2 - 0.193 - 0.7557 = 0.2512\ \mathrm{V},\\
V_{TH1} &= 0.7 + 0.45\left(\sqrt{1.1512} - 0.9487\right) = 0.7559\ \mathrm{V} &&\Rightarrow\; V_P = 0.2510\ \mathrm{V}\ \text{(converged)}.
\end{aligned}
$$

So $V_{TH1} \approx 0.756$ V, and the lowest allowed output voltage is

$$V_{out,min} = V_{in,CM} - V_{TH1} = 1.2\ \mathrm{V} - 0.756\ \mathrm{V} = 0.444\ \mathrm{V}.$$

Each output may move between 0.444 V and 3 V, a range of $3 - 0.444 = 2.556$ V.

### Step 3 — Choosing $R_D$ for the maximum swing

To achieve the maximum symmetric output swing from Problem 4.4(a), choose $R_D$ so that the quiescent output level $V_{out,CM}$ sits in the middle of the allowed range:

$$V_{out,CM} = \frac{V_{DD} + V_{out,min}}{2} = \frac{3 + 0.444}{2}\ \mathrm{V} = 1.722\ \mathrm{V}.$$

At equilibrium each resistor carries $I_{SS}/2$, so

$$
\begin{aligned}
V_{DD} - R_D\frac{I_{SS}}{2} &= V_{out,CM}\\
R_D &= \frac{V_{DD} - V_{out,CM}}{I_{SS}/2} = \frac{3.000\ \mathrm{V} - 1.722\ \mathrm{V}}{0.25\ \mathrm{mA}} = \frac{1.278\ \mathrm{V}}{0.25\ \mathrm{mA}} = 5.11\ \mathrm{k}\Omega .
\end{aligned}
$$

Check: In the approximate swing model, the low output at full current steering is $V_{DD}-R_DI_{SS}\approx3.000\ \mathrm{V}-(5.1117\ \mathrm{k}\Omega)(0.5\ \mathrm{mA})\approx0.444$ V, at the estimated saturation boundary. The high output approaches $V_{DD}$ as its branch current tends to zero.

(Without the body effect, $V_{out,min} = 0.5$ V, $V_{out,CM} = 1.75$ V and $R_D = 1.25\ \mathrm{V}/0.25\ \mathrm{mA} = 5.0$ kΩ.)

### Step 4 — Transconductance of the input devices

Differentiate the square law in Step 2 at fixed $V_{TH}$ to obtain $g_m=\beta V_{ov}=\sqrt{2\beta I_D}$. At the quiescent branch current $I_D=I_{SS}/2$,

$$g_m = \sqrt{2(13.4\ \mathrm{mA/V^2})(0.25\ \mathrm{mA})} = \sqrt{6.70\times10^{-6}}\ \mathrm{A/V} = 2.59\ \mathrm{mS}.$$

(Check: $g_m = 2I_D/V_{ov} = 2(0.25\ \mathrm{mA})/0.193\ \mathrm{V} = 2.59$ mS.)

### Step 5 — Differential gain

Let $v_{in}=v_{in1}-v_{in2}$. For differential excitation the gate excursions are $+v_{in}/2$ and $-v_{in}/2$. The small-signal outputs are $v_{out1}=v_X$ at the drain of $M_1$ and $v_{out2}=v_Y$ at the drain of $M_2$. Define $A_v=(v_X-v_Y)/v_{in}$.

By symmetry the incremental currents cancel at the common source, so $P$ is an AC virtual ground. With $r_O$ neglected, each common-source half inverts its gate excursion with gain $-g_mR_D$.

$$
\begin{aligned}
v_X-v_Y&=-g_mR_D\frac{v_{in}}{2}-g_mR_D\frac{v_{in}}{2}
=-g_mR_D\,v_{in},\\
A_v&=-g_mR_D\approx-(2.59\ \mathrm{mS})(5.11\ \mathrm{k}\Omega)
\approx-13.2\ \mathrm{V/V}.
\end{aligned}
$$

With the given $\lambda$, include channel-length modulation through $r_O$ in parallel with $R_D$ in each half circuit. Retain the DC bias and $g_m$ from Steps 2–4 for this incremental approximation.

$$
\begin{aligned}
r_O &\approx \frac{1}{\lambda I_D} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.25\ \mathrm{mA})} = 40\ \mathrm{k}\Omega,\\
R_D\parallel r_O &\approx \frac{(5.11)(40)}{5.11 + 40}\ \mathrm{k}\Omega \approx 4.53\ \mathrm{k}\Omega.
\end{aligned}
$$

Subtract the small-signal current balances at $X$ and $Y$ to relate the differential output to the differential input.

$$\left(\frac{1}{R_D}+\frac{1}{r_O}\right)(v_X-v_Y)=-g_m(v_{in1}-v_{in2}).$$

This gives the signed gain with the ordering defined above.

$$A_v=\frac{v_X-v_Y}{v_{in1}-v_{in2}}=-g_m(R_D\parallel r_O)\approx-11.7\ \mathrm{V/V}.$$

### Result

For $(v_X-v_Y)/(v_{in1}-v_{in2})$, the gain is about $-11.7$ V/V with $r_O$ and $-13.2$ V/V with its loading neglected. Omitting body effect gives $R_D=5.0$ kΩ and gains of $-11.5$ V/V and $-12.9$ V/V, respectively.

**Common mistake:** Setting $R_DI_{SS}/2$ equal to the full swing (2.56 V), which gives $R_D \approx 10$ kΩ and a gain of about 26. The output would then sit at the *bottom* of its range at equilibrium; it is $R_DI_{SS}$ that equals the full single-ended swing.

**Common mistake:** Computing $g_m$ with the full tail current, $\sqrt{2(13.4\ \mathrm{mA/V^2})(0.5\ \mathrm{mA})} = 3.66$ mS, which gives a gain of about 18.7. Each input device carries only $I_{SS}/2$.

**Common mistake:** Quoting $g_mR_D/2$ as the differential gain. The two outputs each change by $g_mR_D\,v_{in}/2$ in opposite directions, so the differential gain has magnitude $g_mR_D$.
