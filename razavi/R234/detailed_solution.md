# Detailed solution - R234

**Approach:** $V_X$ is the $V_{GS}$ of the diode-connected $M_1$, set by $I_{REF}$. If $V_Y = V_X$, then $M_2$ has the same $V_{GS}$ and $V_{DS}$ as $M_1$ and copies $I_{REF}$ exactly, so $M_3$ (same size) needs the same $V_{GS}$ as $M_1$. KVL from $V_b$ to ground then gives $V_b$.

### Step 1 — $V_X$ from the reference device

From Table 2.1 (`UO = 350 cm^2/V/s`, `TOX = 9e-9 m`) with $\varepsilon_{ox}=3.9\varepsilon_0$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$. Because $V_P$ is unspecified and depends on the upper circuit, we first neglect channel-length modulation ($\lambda=0$) for the primary bias design (and check the sensitivity to Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ in Step 4). All three devices have $W/L = 40/0.5 = 80$ and, with $\gamma = 0$, $V_{TH} = 0.7$ V, even for $M_3$, whose source is above ground. $M_1$ is diode-connected and saturated, so

$$I_{REF} = \frac12\mu_nC_{ox}\frac{W}{L}\left(V_{GS1} - V_{TH}\right)^2, \qquad \mu_nC_{ox}\frac{W}{L} = (134\ \mu\mathrm{A/V^2})(80) = 10.72\ \mathrm{mA/V^2} ,$$

$$V_{ov} = \sqrt{\frac{2I_{REF}}{\mu_nC_{ox}W/L}} = \sqrt{\frac{2(0.3\ \mathrm{mA})}{10.72\ \mathrm{mA/V^2}}} = \sqrt{0.05597\ \mathrm{V^2}} = 0.237\ \mathrm{V} ,$$

$$V_X = V_{GS1} = V_{TH} + V_{ov} = 0.7 + 0.237 = 0.937\ \mathrm{V} .$$

### Step 2 — What $V_Y = V_X$ implies for $M_2$ and $M_3$

$M_2$ has $V_{GS2} = V_{GS1}$, and with $V_Y = V_X$ also $V_{DS2} = V_{DS1}$. Same size, $V_{GS}$ and $V_{DS}$ as $M_1$, so

$$I_{D2} = I_{REF} = 0.3\ \mathrm{mA}$$

(an exact copy even if channel-length modulation were present). $M_3$ is in series with $M_2$, so $I_{D3} = 0.3$ mA; with the same size, current and threshold as $M_1$,

$$V_{GS3} = V_{GS1} = 0.937\ \mathrm{V} .$$

### Step 3 — KVL for $V_b$

$$V_b = V_{GS3} + V_Y = V_{GS1} + V_{GS1} = 2V_{GS1} \approx 1.873\ \mathrm{V} .$$

$V_b$ equals the voltage across a stack of two diode-connected devices carrying $I_{REF}$, which is how it is often generated in practice.

### Step 4 — Check saturation

For $M_2$, $V_{DS2}=V_Y\approx0.937\ \mathrm V$ exceeds $V_{ov}\approx0.237\ \mathrm V$. Step 2 used the saturation square law for $M_3$, so it also requires
$$
V_P-V_Y\ge V_{ov},\qquad
V_P\ge V_b-V_{TH}\approx1.173\ \mathrm V.
$$
With that headroom at $P$, the first-order ($\lambda=0$) cascode bias that gives $V_X=V_Y$ is $V_b\approx1.873\ \mathrm V$.

If Table 2.1's $\lambda=0.1\ \mathrm{V^{-1}}$ is retained, solving $I_{REF}=\frac12\mu_n C_{ox}(W/L)(V_X-V_{TH})^2(1+\lambda V_X)$ gives $V_X\approx0.926\ \mathrm V$. Setting $V_Y=V_X$ still makes $I_{D2}=I_{D3}=I_{REF}$ exactly, while $V_{GS3}$ depends weakly on $V_P$: for $V_P=1.2$–$3.0\ \mathrm V$, $V_{GS3}\approx0.933$–$0.915\ \mathrm V$, giving $V_b=V_X+V_{GS3}\approx1.860$–$1.842\ \mathrm V$ (about $1\%$ below $1.873\ \mathrm V$).

**Common mistake:** Using a bias chosen for maximum swing, such as $V_b=V_{GS}+V_{ov}$. That sets $V_Y=V_{ov}$. The specified $V_Y=V_X=V_{GS1}$ gives the bias in Step 3.

**Common mistake:** Using $W/L = 40$ or $100$ instead of $40/0.5 = 80$ ($\mu_nC_{ox}W/L = 10.72\ \mathrm{mA/V^2}$).

**Common mistake:** Adding a body-effect increase to $V_{TH3}$ because the source of $M_3$ is above ground. With $\gamma = 0$, $V_{GS3} = V_{GS1}$ exactly.
