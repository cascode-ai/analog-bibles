# Detailed solution - A031

For the series-$R$, shunt-$C$ first-order low-pass filter ($H(j\omega)=1/(1+j\omega RC)$), the $-3$ dB corner frequency fixes the product $RC$. A larger resistor needs a smaller capacitor and vice versa, so express both nominal layout areas in terms of the number of resistor squares $N$, add them, and minimize the total area.

### Step 1 — Resistor value and area

Using the nominal sheet resistance $R_\square=50\ \Omega/\square$ and width $W=5\ \mu\mathrm{m}$, a polysilicon resistor of $N=L/W$ squares has resistance, length and layout area

$$
R=NR_\square=50N\ \Omega,\qquad
L=NW=5N\ \mu\mathrm{m},\qquad
A_R=WL=NW^2=25N\ \mu\mathrm{m}^2.
$$

### Step 2 — Capacitor value and area

The $-3$ dB frequency of the first-order RC low-pass filter is $f_{-3\mathrm{dB}}=1/(2\pi RC)$. With $f_{-3\mathrm{dB}}=1$ MHz,

$$
C=\frac{1}{2\pi Rf_{-3\mathrm{dB}}}=\frac{1}{2\pi(50N\ \Omega)(10^6\ \mathrm{Hz})}=\frac{3.183\times10^{-9}}{N}\ \mathrm{F}.
$$

With the nominal capacitance density $C_A=2\ \mathrm{fF/\mu m^2}=2\times10^{-15}\ \mathrm{F/\mu m^2}$, the MOS capacitor area is

$$
A_C=\frac{C}{C_A}=\frac{1}{2\pi R_\square C_A f_{-3\mathrm{dB}}\,N}=\frac{3.183\times10^{-9}\ \mathrm{F}}{(2\times10^{-15}\ \mathrm{F/\mu m^2})\,N}=\frac{1.592\times10^{6}}{N}\ \mu\mathrm{m}^2.
$$

### Step 3 — Minimize the total area

The total active layout area (ignoring contacts and spacing) is

$$
A(N)=A_R+A_C=25N+\frac{1.592\times10^6}{N}\ \mu\mathrm{m}^2,\qquad
\frac{dA}{dN}=25-\frac{1.592\times10^6}{N^2}=0.
$$

Solving for $N>0$ gives

$$
N=\frac{1}{W\sqrt{2\pi R_\square C_A f_{-3\mathrm{dB}}}}=\sqrt{\frac{1.592\times10^6}{25}}=252.3\ \text{squares}.
$$

Because $d^2A/dN^2=2(1.592\times10^6)/N^3>0$, this stationary point is the global minimum. At the optimum, $25N=1.592\times10^6/N$, so the resistor and capacitor areas are equal ($A_R=A_C$), as expected by the AM–GM inequality for the sum of a term proportional to $N$ and a term proportional to $1/N$.

### Step 4 — Component values and areas

| Component | Value | Area |
|---|---|---|
| Resistor | $R=50\times252.3=12.62\ \mathrm{k\Omega}$ ($L=1262\ \mu\mathrm{m}$) | $A_R=25\times252.3=6308\ \mu\mathrm{m}^2$ ($6.31\times10^3\ \mu\mathrm{m}^2$) |
| Capacitor | $C=1/(2\pi\cdot12.62\ \mathrm{k\Omega}\cdot1\ \mathrm{MHz})=12.62\ \mathrm{pF}$ | $A_C=12.62\ \mathrm{pF}/(2\ \mathrm{fF/\mu m^2})=6308\ \mu\mathrm{m}^2$ ($6.31\times10^3\ \mu\mathrm{m}^2$) |

The minimum total area is $A_{\min}=A_R+A_C=1.262\times10^4\ \mu\mathrm{m}^2$ (if rounded to an integer $N=252$ squares, $R=12.60\ \mathrm{k\Omega}$, $C=12.63$ pF, $A_R=6300\ \mu\mathrm{m}^2$, $A_C=6316\ \mu\mathrm{m}^2$, and $A_{\min}$ changes negligibly). As a check, $RC=(12.62\ \mathrm{k\Omega})(12.62\ \mathrm{pF})=159.2$ ns and $1/(2\pi\cdot159.2\ \mathrm{ns})=1.00$ MHz.
