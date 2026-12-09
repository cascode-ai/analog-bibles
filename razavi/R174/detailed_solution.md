# Detailed solution - R174

**Approach:** A threshold mismatch makes $g_{m1} \neq g_{m2}$, which with resistive loads converts a common-mode input into a differential output. Here, however, each diode load's resistance $1/g_{m3}$ depends on the current of *its own* branch. Assuming all transistors are biased in saturation, first analyse the common-mode response under the ideal Chapter 4 square-law model (neglecting channel-length modulation and body effect in $M_1$–$M_4$, while retaining $R_{SS}$ for the tail NMOS) using both large-signal and small-signal equations; then compare with the standard equal-fixed-load estimate and the finite-$r_O$ extension from Table 2.1.

### Step 1 — Bias quantities

From Table 2.1 ($t_{ox}=9\ \mathrm{nm}$, $\mu_n=350\ \mathrm{cm^2/(V\cdot s)}$, $\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$), the gate-oxide capacitance per unit area is $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$, so $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. To estimate the nominal bias, take $I_D\approx I_{SS}/2=0.25$ mA. With a threshold mismatch, the actual branch currents differ. In either branch, the saturated square law is $I_D=\beta V_{ov}^2/2$ and $g_m=\beta V_{ov}$.

$$\beta_n = \mu_nC_{ox}(W/L)_{1,2} = (134\ \mu\mathrm{A/V^2})(100) = 13.4\ \mathrm{mA/V^2}, \qquad \beta_p = \mu_pC_{ox}(W/L)_{3,4} = (38.4\ \mu\mathrm{A/V^2})(20) = 0.768\ \mathrm{mA/V^2},$$

$$
\begin{aligned}
V_{ov1} &= \sqrt{\frac{2(0.25\ \mathrm{mA})}{13.4\ \mathrm{mA/V^2}}} = 0.193\ \mathrm{V}, & g_{m1} &= \sqrt{2\beta_nI_D} = \sqrt{2(13.4)(0.25)}\ \mathrm{mS} = 2.59\ \mathrm{mS},\\
g_{m3} &= \sqrt{2\beta_pI_D} = \sqrt{2(0.768)(0.25)}\ \mathrm{mS} = 0.620\ \mathrm{mS}, & \frac{1}{g_{m3}} &= 1.61\ \mathrm{k}\Omega .
\end{aligned}
$$

Tail impedance. The NMOS tail device carries 0.5 mA:

$$R_{SS} = \frac{1}{\lambda I_{SS}} = \frac{1}{(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})} = 20\ \mathrm{k}\Omega .$$

Mismatch. Let $V_{TH2} = V_{TH1} + \Delta V_{TH}$ with $\Delta V_{TH} = 1$ mV. Both devices have the same $V_{GS}$, so their overdrives differ by 1 mV and

$$\Delta g_m = \beta_n\Delta V_{TH} = 13.4\ \mu\mathrm{S}, \qquad \frac{\Delta g_m}{g_{m1}} = \frac{\Delta V_{TH}}{V_{ov1}} = \frac{1\ \mathrm{mV}}{193\ \mathrm{mV}} = 0.52\ \%.$$

### Step 2 — Large-signal view: the output difference does not depend on the input common mode

Diode-connected $M_3$ carries exactly the current of $M_1$ and is saturated, so

$$I_{D1} = \tfrac12\beta_p\left(V_{DD} - V_X - |V_{THP}|\right)^2 \quad\Longrightarrow\quad V_X = V_{DD} - |V_{THP}| - \sqrt{\frac{2I_{D1}}{\beta_p}} .$$

With $I_{D1} = \tfrac12\beta_n(V_{in,CM} - V_P - V_{TH1})^2$, $\sqrt{2I_{D1}/\beta_p} = \sqrt{\beta_n/\beta_p}\,(V_{in,CM} - V_P - V_{TH1})$, and likewise on the right with $V_{TH2}$:

$$
\begin{aligned}
V_X &= V_{DD} - |V_{THP}| - \sqrt{\beta_n/\beta_p}\,(V_{in,CM} - V_P - V_{TH1}),\\
V_Y &= V_{DD} - |V_{THP}| - \sqrt{\beta_n/\beta_p}\,(V_{in,CM} - V_P - V_{TH2}),\\
V_X - V_Y &= \sqrt{\beta_n/\beta_p}\,(V_{TH1} - V_{TH2}) .
\end{aligned}
$$

$V_{in,CM}$ and $V_P$ cancel. A common-mode input moves $V_P$ (through $R_{SS}$) and changes both currents, but the differential output stays fixed at

$$|V_X - V_Y| = \sqrt{\frac{13.4}{0.768}}\times 1\ \mathrm{mV} = 4.18\times 1\ \mathrm{mV} = 4.18\ \mathrm{mV}.$$

The mismatch produces only a constant offset, with no common-mode-to-differential conversion.

### Step 3 — Small-signal view: why the mismatch cancels

For a common-mode input $v_{cm}$, each input device is a current source $g_{mk}(v_{cm} - v_P)$ from its drain to $P$; $R_{SS}$ goes from $P$ to ground; the diode loads are $1/g_{m3}$ (left) and $1/g_{m4}$ (right) to ac ground.

<!-- diagram: diagram-01.cir -->

The drains respond with

$$v_X = -\frac{g_{m1}}{g_{m3}}(v_{cm} - v_P), \qquad v_Y = -\frac{g_{m2}}{g_{m4}}(v_{cm} - v_P).$$

Each load carries its own branch current, so $g_{m3} = \sqrt{2\beta_pI_{D1}}$ while $g_{m1} = \sqrt{2\beta_nI_{D1}}$:

$$\frac{g_{m1}}{g_{m3}} = \sqrt{\frac{\beta_n}{\beta_p}} = \frac{g_{m2}}{g_{m4}} = 4.18 .$$

The two drain-to-gate gain factors are identical even with unequal branch currents. Allowing distinct gate perturbations and subtracting the two drain equations gives

$$v_X-v_Y=-\sqrt{\frac{\beta_n}{\beta_p}}(v_{in1}-v_{in2}).$$

The source perturbation cancels for any $R_{SS}$. For common-mode drive $v_{in1}=v_{in2}$, so $A_{CM-DM}=0$. For differential drive, $|A_{DM}|\approx4.18$ V/V. Hence

$$\mathrm{CMRR} = \frac{|A_{DM}|}{|A_{CM-DM}|} \to \infty\quad\text{(ideal square-law model for }M_1\text{--}M_4\text{)}.$$

### Step 4 — The standard estimate (equal, fixed load resistances)

The usual textbook estimate gives both loads the same fixed resistance $1/g_{m3}$ and keeps only the transconductance mismatch. KCL at $P$ gives $v_{cm} - v_P = v_{cm}/[1 + (g_{m1} + g_{m2})R_{SS}]$, so

$$
\begin{aligned}
|A_{CM-DM}| &= \frac{\Delta g_m\,(1/g_{m3})}{1 + 2g_mR_{SS}}, \qquad |A_{DM}| = \frac{g_m}{g_{m3}},\\
\mathrm{CMRR} &= \frac{g_m}{\Delta g_m}\left(1 + 2g_mR_{SS}\right).
\end{aligned}
$$

Numerically:

$$
\begin{aligned}
\frac{g_m}{\Delta g_m} &= \frac{V_{ov1}}{\Delta V_{TH}} = \frac{0.193\ \mathrm{V}}{1\ \mathrm{mV}} = 193,\\
1 + 2g_mR_{SS} &= 1 + 2(2.59\ \mathrm{mS})(20\ \mathrm{k}\Omega) = 1 + 103.5 = 104.5,\\
\mathrm{CMRR} &= 193\times 104.5 \approx 2.02\times10^4 \quad(\approx 86\ \mathrm{dB}).
\end{aligned}
$$

This estimate ignores that each diode's $1/g_m$ tracks its own current, the very effect that gives perfect cancellation in Step 3.

Including the Table 2.1 channel-length modulation parameters ($\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$) as incremental output resistances $r_O$ for $M_1$–$M_4$ while keeping the square-law DC bias causes the shunt conductances to scale as $I_D$, whereas the diode transconductance scales as $\sqrt{I_D}$. The branch gains then differ slightly, and solving the small-signal nodal equations gives $\mathrm{CMRR}\approx1.83\times10^4$ (about 85.3 dB). Similarly, retaining body effect in $M_1$ and $M_2$ from Table 2.1 increases the tail common-mode degeneration factor and raises the equal-load estimate to about $2.4\times10^4$.

### Result

Assuming all transistors are saturated and neglecting channel-length modulation and body effect in $M_1$–$M_4$ (ideal square-law model), the threshold mismatch causes no common-mode-to-differential conversion: $V_X - V_Y = \sqrt{\beta_n/\beta_p}\,(V_{TH1} - V_{TH2})$ is independent of the input common-mode level. So $A_{CM-DM} = 0$ and the CMRR is infinite. The mismatch only produces a fixed differential offset of about $4.18\times 1\ \mathrm{mV} \approx 4.2$ mV.

The standard estimate, which gives both sides the same load $1/g_{m3}$, is

$$\mathrm{CMRR} \approx \frac{g_m}{\Delta g_m}\left(1 + 2g_mR_{SS}\right) = 193\times 104.5 \approx 20{,}200\ (\approx 86\ \mathrm{dB}),$$

with $g_m = 2.59$ mS, $\Delta g_m = 13.4\ \mu$S and $R_{SS} = 20$ kΩ.

**Common mistake:** Claiming an infinite CMRR for the wrong reason, for example by treating the tail as an ideal current source or by asserting that threshold mismatch never matters. With resistive loads the same mismatch gives a finite CMRR; the cancellation here comes from the diode loads tracking their branch currents.

**Common mistake:** Quoting CMRR $= g_m/\Delta g_m = 193$, i.e. forgetting the tail's common-mode degeneration $1 + 2g_mR_{SS} = 104.5$.

**Common mistake:** Using $R_{SS} = 10$ kΩ (from a 1-mA current). The tail carries $I_{SS} = 0.5$ mA, so $R_{SS} = 1/(0.1\times 0.5\ \mathrm{mA}) = 20$ kΩ.
