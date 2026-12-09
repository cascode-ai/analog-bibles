# Detailed solution - R214

**Approach:** Each output must stay inside the window in which both transistors on its side remain saturated: the PMOS load $M_3$ leaves saturation if the output rises too high, and the input device $M_1$ if it falls too low. Compute both limits from the bias currents (square law, $\lambda$ neglected); the lower one needs the source voltage of $M_1$ and its body-effect-raised threshold. The allowable swing is the distance between the limits.

### Step 1 — Bias currents and device parameters

Each branch carries

$$I_D = \frac{I_{SS}}{2} = 0.5\ \mathrm{mA},$$

From Table 2.1 ($t_{ox}=9\ \mathrm{nm}$, $\mu_n=350\ \mathrm{cm^2/V/s}$, $\mu_p=100\ \mathrm{cm^2/V/s}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=(3.9\times8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.837\ \mathrm{fF/\mu m^2}$, giving $\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_pC_{ox}\approx38.4\ \mu\mathrm{A/V^2}$ (exact $134.3$ and $38.37\ \mu\mathrm{A/V^2}$ shift the voltages below by less than $0.3\ \mathrm{mV}$). With $W/L = 50/0.5 = 100$,

$$k_n = \mu_nC_{ox}\frac WL = 13.4\ \mathrm{mA/V^2}, \qquad k_p = \mu_pC_{ox}\frac WL = 3.84\ \mathrm{mA/V^2}.$$

### Step 2 — Upper limit: $M_3$ must stay saturated

$V_{SD3} \ge V_{SG3} - |V_{THP}|$ requires

$$V_{out1} \le V_{DD} - |V_{GS3} - V_{TH3}| ,$$

with the overdrive set by the fixed bias current:

$$|V_{GS3} - V_{TH3}| = \sqrt{\frac{2|I_{D3}|}{k_p}} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{3.84\ \mathrm{mA/V^2}}} = \sqrt{0.260}\ \mathrm{V} = 0.510\ \mathrm{V}.$$

So

$$V_{out,max} = 3 - 0.510 = 2.49\ \mathrm{V}.$$

### Step 3 — Lower limit: $M_1$ must stay saturated

Call the common source node of $M_1$, $M_2$ P. With $V_{DS1} = V_{out1} - V_P$ and $V_{GS1} = V_{in,CM} - V_P$, $V_{DS1} \ge V_{GS1} - V_{TH1}$ becomes

$$V_{out1} - V_P \ge V_{in,CM} - V_P - V_{TH1}\quad\Longrightarrow\quad V_{out1} \ge V_{in,CM} - V_{TH1}:$$

the output may sit one threshold *below* the gate. The source of $M_1$ is at $V_P > 0$ with its bulk grounded, so $V_{TH1}$ is raised by the body effect and $V_P$ is needed.

Overdrive of $M_1$:

$$V_{ov1} = \sqrt{\frac{2I_{D1}}{k_n}} = \sqrt{\frac{2(0.5\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = \sqrt{0.0746}\ \mathrm{V} = 0.273\ \mathrm{V}.$$

Source voltage and threshold (coupled):

$$V_P = V_{in,CM} - V_{ov1} - V_{TH1} = 1.5 - 0.273 - V_{TH1}, \qquad V_{TH1} = 0.7 + 0.45\left(\sqrt{0.9 + V_P} - \sqrt{0.9}\right).$$

Iterating from $V_P = 0.43$ V:

$$
\begin{aligned}
V_{TH1} &= 0.7 + 0.45(\sqrt{1.330} - 0.9487) = 0.7 + 0.45(1.1533 - 0.9487) = 0.792\ \mathrm{V}\ \Rightarrow\ V_P = 1.5 - 0.273 - 0.792 = 0.435\ \mathrm{V},\\
V_{TH1} &= 0.7 + 0.45(\sqrt{1.335} - 0.9487) = 0.7 + 0.45(1.1553 - 0.9487) = 0.793\ \mathrm{V}\ \Rightarrow\ V_P = 0.434\ \mathrm{V}.
\end{aligned}
$$

It has converged: $V_P \approx 0.434$ V and $V_{TH1} \approx 0.793$ V, so

$$V_{out,min} = V_{in,CM} - V_{TH1} = 1.5 - 0.793 = 0.707\ \mathrm{V}.$$

(Without body effect $V_{TH1} = 0.7$ V and the lower limit would be 0.8 V.)

### Step 4 — Convert the saturation window to peak-to-peak swing

Let $V_L,V_H$ be the lower and upper limits from Steps 3 and 2. To use the entire window, hold the output common mode at the midpoint. In the ideal $\lambda=0$ bias model, $V_b$ sets the PMOS current and leaves the quiescent output voltage within the window undetermined.

$$
V_{out,CM}=\frac{V_H+V_L}{2}\approx1.5984\ \mathrm V,\quad
V_{pp,SE}=V_H-V_L\approx1.7825\ \mathrm V,\quad
V_{pp,DM}=2(V_H-V_L)\approx3.5650\ \mathrm V.
$$

Opposite swings give differential extrema of $\pm(V_H-V_L)$. Neglecting body effect gives $V_L=0.800$ V with the same upper limit, or 1.690 V single-ended and 3.379 V differential peak-to-peak.

**Common mistake:** Taking the upper limit as $V_{DD}$ or $V_{DD} - |V_{THP}|$. A current-source load stays saturated only while its drain is at least one *overdrive* (0.51 V), not one threshold, below $V_{DD}$.

**Common mistake:** Taking the lower limit as $V_P = V_{in,CM} - V_{GS1}$ (about 0.43 V). $M_1$ stays saturated while its drain is no more than one *threshold* below its gate, so the limit is $V_{in,CM} - V_{TH1}$, with $V_{TH1} \approx 0.79$ V from the body effect.

**Common mistake:** Computing the PMOS overdrive with $\mu_nC_{ox}$ or with the full 1 mA. $M_3$ is a PMOS carrying 0.5 mA: $\sqrt{2(0.5\ \mathrm{mA})/(3.84\ \mathrm{mA/V^2})} = 0.51$ V.
