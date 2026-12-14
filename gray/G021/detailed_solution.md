# Detailed solution - G021

Find the operating point first: $\gamma$ from the process data, the body-affected threshold at $V_{SB}=1\,\mathrm{V}$, the overdrive, and the operating region. Then compute the transconductances and output resistance from the square-law model, the gate capacitances from the channel charge and overlaps, and the junction capacitances from their reverse biases, and place them in the four-terminal small-signal model.

### Step 1 — Threshold and operating region

Using the standard silicon and oxide constants $\epsilon_{ox}=3.45\times10^{-13}\,\mathrm{F/cm}$, $\epsilon_{Si}=1.04\times10^{-12}\,\mathrm{F/cm}$, and $q=1.6\times10^{-19}\,\mathrm{C}$ (with $t_{ox}=80\,\text{Å}=80\times10^{-8}\,\mathrm{cm}$):

$$
C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.45\times10^{-13}\,\mathrm{F/cm}}{80\times10^{-8}\,\mathrm{cm}}=4.31\times10^{-7}\,\mathrm{F/cm^2}=4.31\,\mathrm{fF/\mu m^2},
$$
$$
\gamma=\frac{\sqrt{2q\epsilon_{Si}N_A}}{C_{ox}}=\frac{\sqrt{2(1.6\times10^{-19}\,\mathrm{C})(1.04\times10^{-12}\,\mathrm{F/cm})(5\times10^{15}\,\mathrm{cm^{-3}})}}{4.31\times10^{-7}\,\mathrm{F/cm^2}}=0.0946\,\mathrm{V^{1/2}}.
$$

With $V_{SB}=1\,\mathrm{V}$:

$$
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_{SB}}-\sqrt{2\phi_f}\right)=0.6\,\mathrm{V}+(0.0946\,\mathrm{V^{1/2}})\left(\sqrt{1.6}-\sqrt{0.6}\right)\mathrm{V^{1/2}}=0.646\,\mathrm{V}.
$$

So $V_{ov}=V_{GS}-V_t=1-0.646=0.354\,\mathrm{V}$. Since $V_{DS}=2\,\mathrm{V}>V_{ov}$, the device is in the active region. Let $I_{D0}$ denote the square-law current without channel-length modulation:

$$
I_{D0}=\frac{k'}{2}\frac{W}{L}V_{ov}^2=\frac{1}{2}(194\,\mu\mathrm{A/V^2})(10)(0.354\,\mathrm{V})^2=121.3\,\mu\mathrm{A},
$$

and including the channel-length modulation factor $1+\lambda V_{DS}=1+0.024(2)=1.048$ gives $I_D=I_{D0}(1+\lambda V_{DS})=127.1\,\mu\mathrm{A}$.

### Step 2 — $g_m$, $g_{mb}$, and $r_o$

Differentiating $I_D=\tfrac{1}{2}k'(W/L)(V_{GS}-V_t)^2(1+\lambda V_{DS})$ with respect to $V_{GS}$:

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=k'\frac{W}{L}V_{ov}(1+\lambda V_{DS})=(1.94\,\mathrm{mA/V^2})(0.354\,\mathrm{V})(1.048)=0.719\,\mathrm{mA/V}
$$

($0.686\,\mathrm{mA/V}$ without the CLM factor). The body acts as a back gate through $V_t$; with $\chi=\partial V_t/\partial V_{SB}=\gamma/(2\sqrt{2\phi_f+V_{SB}})$,

$$
\chi=\frac{0.0946}{2\sqrt{1.6}}=\frac{0.0946}{2(1.265)}=0.0374,\qquad g_{mb}=\chi g_m=(0.0374)(0.719\,\mathrm{mA/V})=26.9\,\mu\mathrm{A/V}.
$$

Differentiating $I_D$ with respect to $V_{DS}$ gives the output conductance $g_o=\partial I_D/\partial V_{DS}=\lambda I_{D0}$, so

$$
r_o=\frac{1}{\lambda I_{D0}}=\frac{1}{(0.024\,\mathrm{V^{-1}})(121.3\,\mu\mathrm{A})}=343\,\mathrm{k\Omega}
$$

(using the approximation $r_o \approx 1/(\lambda I_D)$ with $I_D=127.1\,\mu\mathrm{A}$ gives $328\,\mathrm{k\Omega}$).

### Step 3 — Capacitances

In the active region the channel is pinched off at the drain, so the channel charge contributes $\tfrac{2}{3}WLC_{ox}$ to $C_{gs}$ and zero to $C_{gd}$; the gate overlap capacitance $C_{ol}=2\,\mathrm{fF}$ adds to each:

$$
C_{gs}=\frac{2}{3}(10\,\mu\mathrm{m})(1\,\mu\mathrm{m})(4.31\,\mathrm{fF/\mu m^2})+2\,\mathrm{fF}=28.8\,\mathrm{fF}+2\,\mathrm{fF}=30.8\,\mathrm{fF},\qquad C_{gd}=2\,\mathrm{fF},\qquad C_{gb}=5\,\mathrm{fF}.
$$

The source–body junction is reverse biased by $V_{SB}=1\,\mathrm{V}$ and the drain–body junction by $V_{DB}=V_{DS}+V_{SB}=3\,\mathrm{V}$. Using the abrupt-junction law $C=C_0/\sqrt{1+V_R/\psi_0}$ with $\psi_0=0.7\,\mathrm{V}$:

$$
C_{sb}=\frac{20\,\mathrm{fF}}{\sqrt{1+1/0.7}}=12.8\,\mathrm{fF},\qquad
C_{db}=\frac{20\,\mathrm{fF}}{\sqrt{1+3/0.7}}=8.7\,\mathrm{fF}.
$$

### Step 4 — The equivalent circuit

- $C_{gs}=30.8\,\mathrm{fF}$ from G to S, $C_{gd}=2\,\mathrm{fF}$ from G to D, $C_{gb}=5\,\mathrm{fF}$ from G to B;
- dependent current sources $g_mv_{gs}$ ($g_m=0.719\,\mathrm{mA/V}$) and $g_{mb}v_{bs}$ ($g_{mb}=26.9\,\mu\mathrm{A/V}$), both pointing from D to S;
- $r_o=343\,\mathrm{k\Omega}$ between D and S;
- $C_{sb}=12.8\,\mathrm{fF}$ between S and B, and $C_{db}=8.7\,\mathrm{fF}$ between D and B.

![Four-terminal NMOS small-signal equivalent circuit at VGS = 1 V, VDS = 2 V, VSB = 1 V](/q/G021/solution-small-signal.svg)
