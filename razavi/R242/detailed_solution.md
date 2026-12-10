# Detailed solution - R242

**Approach:** Compute the gains from differential and common-mode inputs to the same single-ended output. The finite tail resistance allows the common-mode input to change the tail current and therefore the output.

### Step 1 — Bias and device parameters

Assume the transistors are perfectly matched, with standard CMOS bulk ties (NMOS bulks grounded, PMOS bulks at $V_{DD}=3\ \mathrm{V}$). From Table 2.1 (`TOX = 9e-9 m`, `UO = 350 / 100 cm^2/V/s`) with $\varepsilon_{ox}=3.9\varepsilon_0$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. Each input branch carries $I_D=I_{D5}/2=0.25\ \mathrm{mA}$, and $W/L=100$. Use the saturation estimates $g_m\simeq\sqrt{2\mu C_{ox}(W/L) I_D}$ and $r_O\simeq1/(\lambda I_D)$. With the NMOS and PMOS coefficients $\mu C_{ox}(W/L)$ equal to $13.4$ and $3.84\ \mathrm{mA/V^2}$, respectively,

$$g_{m1}=g_{m2}\simeq2.59\ \mathrm{mS},\quad
g_{m3}=g_{m4}\simeq1.39\ \mathrm{mS},\quad
r_{O1}=r_{O2}\simeq40\ \mathrm{k}\Omega,\quad
r_{O3}=r_{O4}\simeq20\ \mathrm{k}\Omega.$$

For the tail, $r_{O5}\simeq1/[(0.1\ \mathrm{V^{-1}})(0.5\ \mathrm{mA})]=20\ \mathrm{k}\Omega$.

The NMOS source-to-bulk voltage is $V_P$. From $V_{ov1}=\sqrt{2I_D/[\mu_n C_{ox}(W/L)]}\simeq0.193\ \mathrm{V}$ and the body-effect threshold relation,
$$V_P=1.5\ \mathrm{V}-V_{TH0}-\gamma\left(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\right)-V_{ov1}.$$
Set $u=\sqrt{2|\phi_F|+V_P}$. The equation becomes $u^2+\gamma u=2|\phi_F|+1.5\ \mathrm{V}-V_{TH0}-V_{ov1}+\gamma\sqrt{2|\phi_F|}$. The positive root gives $V_P\simeq0.501\ \mathrm{V}$. Hence

$$g_{mb1}=g_{m1}\frac{\gamma}{2\sqrt{2|\phi_F|+V_P}}\simeq(2.59\ \mathrm{mS})(0.190)\simeq0.492\ \mathrm{mS}.$$

### Step 2 — Gain estimates

For $v_d=v_1-v_2$, apply $+v_d/2$ to $M_1$ and $-v_d/2$ to $M_2$. To leading order the input branch current changes are $+g_{m1}v_d/2$ and $-g_{m1}v_d/2$. The mirror copies the increase from the F branch into the output as increased pull-up current, while $M_2$ draws less current. The two contributions give $A_{DM}=v_o/v_d\simeq g_{m1}(r_{O2}\|r_{O4})\simeq34.5$.

For a common-mode input $v_1=v_2=v_{CM}$, the branch-difference equations give $v_o=v_F$ in the matched linear model. The two halves can be merged for this excitation.

<!-- diagram: diagram-01.cir -->

To estimate $A_{CM}$, neglect the input and load output conductances in this merged circuit while retaining $r_{O5}$. The incremental tail current $i$ satisfies $i=2g_{m1}v_{CM}-2(g_{m1}+g_{mb1})v_P$ and $v_P=i r_{O5}$. The diode load gives $v_o\simeq-i/(2g_{m3})$, so

$$A_{CM}\simeq-\frac{g_{m1}/g_{m3}}{1+2(g_{m1}+g_{mb1})r_{O5}}\simeq-0.0150.$$

Thus $|A_{DM}/A_{CM}|\simeq2.30\times10^3$, or $20\log_{10}(\mathrm{CMRR})\simeq67.2\ \mathrm{dB}$. Setting $g_{mb1}=0$ in the same approximation gives $1.93\times10^3$ (65.7 dB).

### Step 3 — Check with all output conductances

Let $g_n=1/r_{O2}$, $g_p=1/r_{O4}$, $g_t=1/r_{O5}$, $g_m=g_{m1}$, $g_{mp}=g_{m3}$ and $G=g_m+g_{mb1}+g_n$. KCL at F, the output and P gives
$$
\begin{aligned}
(g_n+g_{mp}+g_p)v_F-Gv_P&=-g_m v_1,\\
g_{mp}v_F+(g_n+g_p)v_o-Gv_P&=-g_m v_2,\\
-g_n(v_F+v_o)+(2G+g_t)v_P&=g_m(v_1+v_2).
\end{aligned}
$$
Subtracting the first two branch relations yields $(g_n+g_p)(v_o-v_F)=g_m(v_1-v_2)$. Using the two excitations in Step 2 yields $A_{DM}\simeq33.91$ and $A_{CM}\simeq-0.01440$, hence $\mathrm{CMRR}\simeq2.36\times10^3$ (67.4 dB). Setting $g_{mb1}=0$ in these equations gives $1.99\times10^3$ (66.0 dB).

Including the dc factor $1+\lambda V_{DS}$ (or $1+\lambda V_{SD}$ for PMOS) in the bias changes the numerical device parameters. Using Table 2.1's PMOS `VTO = -0.8 V` ($|V_{THp}|=0.8\ \mathrm{V}$), the matched bias gives $g_{m1}\simeq2.76\ \mathrm{mS}$ and $g_{m3}\simeq1.53\ \mathrm{mS}$ via $g_m=2I_D/V_{ov}$. Using these transconductances in the nodal equations while retaining $r_O\simeq1/(\lambda I_D)$ gives about $2.77\times10^3$ with body effect. Using $r_O=(1+\lambda V_{DS})/(\lambda I_D)$ at that same bias (with $V_{SD}$ for PMOS) as well gives about $3.46\times10^3$. These variations reflect whether $1+\lambda V_{DS}$ (or $1+\lambda V_{SD}$) is retained in the dc bias and $r_O$ formulas.
