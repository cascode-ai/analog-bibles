# Detailed solution - R237

**Approach:** Node X drives the gates of $M_1$ and $M_2$ directly, so $V_X = V_{GS1}$, fixed by $I_{REF}$. $V_b$ sets node A through $M_0$, $V_A = V_b - V_{GS0}$, and must be high enough to keep $M_1$ saturated ($V_A \ge V_{ov1}$) and low enough to keep $M_0$ saturated ($V_X - V_A \ge V_{ov0}$). The source of $M_0$ sits at $V_A$ above its grounded bulk, so its threshold includes the body effect.

### Step 1 — $V_X$ and the two overdrives

$(W/L)_1 = (W/L)_2 = 20/0.5 = 40$ and $(W/L)_0 = (W/L)_3 = 60/0.5 = 120$. In this low-voltage cascode current mirror, the acceptable range of $V_b$ is the interval that keeps both reference devices $M_0$ and $M_1$ saturated (which also keeps matched $M_2$ saturated whenever the output node has sufficient headroom). Both $M_1$ and $M_0$ carry $I_{REF} = 100\ \mu\mathrm A$, and by standard CMOS convention all NMOS bulks are tied to ground.

From Table 2.1 (`UO = 350 cm^2/V/s`, `TOX = 9e-9 m`) with $\varepsilon_{ox}=3.9\varepsilon_0$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$. As a first-order DC bias approximation (neglecting Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$, which shifts the bounds by less than $9\ \mathrm{mV}$), the saturation square law is $I_D=\mu_n C_{ox}(W/L)V_{ov}^2/2$. Solve it for each device's overdrive.

$$V_{ov1} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(40)}} = \sqrt{0.03731\ \mathrm{V^2}} = 0.193\ \mathrm{V}, \qquad V_X = V_{GS1} = 0.7 + 0.193 = 0.893\ \mathrm{V}$$

($M_1$ has $V_{SB} = 0$; this requires $M_1$ to be saturated, the first condition below).

$$V_{ov0} = \sqrt{\frac{2(100\ \mu\mathrm{A})}{(134\ \mu\mathrm{A/V^2})(120)}} = \sqrt{0.01244\ \mathrm{V^2}} = 0.112\ \mathrm{V} .$$

$M_0$ has $V_{SB0} = V_A$, so

$$V_{TH0}(V_A) = 0.7 + 0.45\left(\sqrt{0.9 + V_A} - \sqrt{0.9}\right), \qquad \sqrt{0.9} = 0.9487 ,$$

$$V_A = V_b - V_{GS0} = V_b - V_{TH0}(V_A) - V_{ov0} .$$

Raising $V_b$ raises $V_A$, so each saturation condition becomes a bound on $V_b$.

### Step 2 — Lower bound: $M_1$ saturated

$V_{DS1} \ge V_{GS1} - V_{TH1}$ means

$$V_A \ge V_{ov1} = 0.193\ \mathrm{V} .$$

At the edge, $V_A = 0.193$ V:

$$V_{TH0} = 0.7 + 0.45\left(\sqrt{0.9 + 0.193} - 0.9487\right) = 0.7 + 0.45(1.0455 - 0.9487) = 0.7 + 0.0436 = 0.744\ \mathrm{V} ,$$

$$V_{GS0} = V_{TH0} + V_{ov0} \approx 0.855\ \mathrm{V}, \qquad V_{b,min} = V_A + V_{GS0} = 0.193 + 0.855 = 1.048\ \mathrm{V} .$$

### Step 3 — Upper bound: $M_0$ saturated

$M_0$ has its drain at X and its source at A, so $V_{DS0} \ge V_{ov0}$ means

$$V_X - V_A \ge V_{ov0} \quad\Longleftrightarrow\quad V_A \le V_X - V_{ov0} \approx 0.782\ \mathrm{V} .$$

At the edge, $V_A = 0.782$ V:

$$V_{TH0} = 0.7 + 0.45\left(\sqrt{0.9 + 0.782} - 0.9487\right) = 0.7 + 0.45(1.2968 - 0.9487) = 0.7 + 0.1566 = 0.857\ \mathrm{V},$$

$$V_{b,max} = V_A + V_{TH0} + V_{ov0} \approx 1.750\ \mathrm{V} .$$

Equivalently, $V_b - V_X \le V_{TH0}$ gives $V_{b,max} = V_X + V_{TH0} = 0.893 + 0.857 = 1.750$ V.

### Step 4 — Comparison without body effect

With $V_{TH0} = 0.7$ V throughout:

$$V_{b,min} = V_{ov1} + 0.7 + V_{ov0} \approx 1.005\ \mathrm{V}, \qquad V_{b,max} = V_X + 0.7 = 1.593\ \mathrm{V} .$$

The body effect raises both bounds: by 44 mV at the bottom, where $V_{SB0}$ is small, and by 157 mV at the top, where it is large. Retaining Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ gives $V_X\approx0.886$–$0.891\ \mathrm V$ and $V_b\in[1.042,\ 1.742]\ \mathrm V$, confirming that the $\lambda=0$ approximation is accurate to within $9\ \mathrm{mV}$.
