# Detailed solution - G346

Start from the small-signal parameters and equivalent input noise generators $(v_{i,T}, i_{i,T})$ of the bare common-emitter transistor at its external base, then refer them through the series 100-kΩ resistor to its source side while adding that resistor's thermal noise. Evaluate the resulting textbook expressions numerically, and verify them against the exact small-signal solution with all five independent physical noise sources (including the 10-kΩ collector load).

### Step 1 — Small-signal parameters and input resistance

Using the hybrid-$\pi$ model (neglecting the Early effect, $r_o \to \infty$, flicker noise, and capacitances) at $I_C = 0.5$ mA, $\beta = 100$, $r_b = 100\ \Omega$, $R = 100$ kΩ, and $kT/q = 26$ mV,

$$
g_m=\frac{I_C}{kT/q}=\frac{0.5\ \mathrm{mA}}{26\ \mathrm{mV}}=19.23\ \mathrm{mS}\ (\approx19.2\ \mathrm{mS}),\qquad
\frac{1}{g_m}=52\ \Omega,\qquad
\frac{1}{2g_m}=26\ \Omega,
$$

$$
r_\pi=\frac{\beta}{g_m}=5.2\ \mathrm{k\Omega},\qquad
I_B=\frac{I_C}{\beta}=5\ \mu\mathrm A.
$$

The small-signal input resistance seen from the source side of $R$ is

$$
R_{\mathrm{in}}=R+r_b+r_\pi=100+0.1+5.2\ \mathrm{k\Omega}=105.3\ \mathrm{k\Omega}>100\ \mathrm{k\Omega},
$$

meeting the stated requirement.

### Step 2 — Equivalent input generators of the bare transistor

For the BJT alone (external base $B$ to grounded emitter, temporarily setting aside the load $R_L$), the independent physical noise sources are base-resistance thermal noise $\overline{v_b^2}/\Delta f = 4kTr_b$, base shot noise $\overline{i_b^2}/\Delta f = 2qI_B$, and collector shot noise $\overline{i_c^2}/\Delta f = 2qI_C$. Referring them to the external base (shorting $B$ to ground for $v_{i,T}$ and leaving $B$ open for $i_{i,T}$, with $v_{i,T}$ in series with $B$ and $i_{i,T}$ directed from ground into $B$) gives the exact instantaneous relations

$$
v_{i,T}=v_b-i_b r_b+i_c\left(\frac{1}{g_m}+\frac{r_b}{\beta}\right),\qquad
i_{i,T}=-i_b+\frac{i_c}{\beta}.
$$

For the bare transistor alone, $r_b/\beta = 1\ \Omega \ll 1/g_m = 52\ \Omega$, $2qI_B r_b^2 = 1.60\times10^{-20}\ \mathrm{V^2/Hz} \ll 4kTr_b = 1.66\times10^{-18}\ \mathrm{V^2/Hz}$, and $2qI_C/g_m^2 = 2qI_C(kT/qI_C)^2 = 4kT/(2g_m)$, yielding the standard spectral densities

$$
\frac{\overline{v_{i,T}^2}}{\Delta f}\approx4kT\left(r_b+\frac{1}{2g_m}\right),\qquad
\frac{\overline{i_{i,T}^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

### Step 3 — Referring through the series 100-kΩ resistor

Place $R = 100$ kΩ with its series thermal noise voltage $v_R$ ($\overline{v_R^2}/\Delta f = 4kTR$) in series with the external base $B$:

- **Input shorted (source side of $R$ to ground):** $v_R$ and $v_{i,T}$ are already in series in the input loop, while $i_{i,T}$ sits in parallel with $R$ to ground; by a Norton-to-Thévenin transformation, $i_{i,T}$ produces an additional series voltage $i_{i,T}R$.
- **Input open (source side of $R$ open):** no ac current can flow through the open port, so $v_R$ and $v_{i,T}$ cause zero base current and zero output, while all of $i_{i,T}$ still flows into the transistor base; hence the current generator is unchanged.

Combining the exact instantaneous relations (before adding $R_L$) gives

$$
v_i=v_R+v_{i,T}+i_{i,T}R=v_R+v_b-i_b(R+r_b)+i_c\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right),\qquad
i_i=i_{i,T}=-i_b+\frac{i_c}{\beta}.
$$

Because $v_R$, $v_b$, $i_b$, and $i_c$ are mutually uncorrelated physical sources, squaring and averaging yields the exact spectral densities (excluding $R_L$):

$$
\frac{\overline{v_i^2}}{\Delta f}=4kT(R+r_b)+2qI_B(R+r_b)^2+2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

When the small collector-shot-noise $(R+r_b)/\beta$ contribution is omitted relative to the dominant $2qI_B(R+r_b)^2$ term (retaining $2qI_C/g_m^2 = 4kT/(2g_m)$), this reduces to the compact textbook expression

$$
\frac{\overline{v_i^2}}{\Delta f}\approx4kT\left(R+r_b+\frac{1}{2g_m}\right)+2qI_B(R+r_b)^2,\qquad
\frac{\overline{i_i^2}}{\Delta f}=2q\left(I_B+\frac{I_C}{\beta^2}\right).
$$

Notice that $r_b$ combines directly with $R$ in $i_b(R+r_b)$ because both resistances lie in series with the internal base. Moreover, both $v_i$ and $i_i$ are dominated by the same base-current shot noise $i_b$, so the two equivalent input generators are strongly correlated (exact correlation coefficient $\rho \approx 0.95$).

### Step 4 — Numerical values (first-order expression)

Using unrounded intermediate values ($1/2g_m = 26\ \Omega$, $I_B = 5\ \mu\mathrm{A}$, $R+r_b = 100.1$ kΩ):

$$
\begin{aligned}
4kT\left(R+r_b+\frac{1}{2g_m}\right)&=(1.66\times10^{-20}\ \mathrm{V\cdot C})(100.126\ \mathrm{k\Omega})=1.662\times10^{-15}\ \mathrm{V^2/Hz},\\
2qI_B(R+r_b)^2&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A)(100.1\ \mathrm{k\Omega})^2=1.603\times10^{-14}\ \mathrm{V^2/Hz},\\
\frac{\overline{v_i^2}}{\Delta f}&\approx1.769\times10^{-14}\ \mathrm{V^2/Hz}\approx1.77\times10^{-14}\ \mathrm{V^2/Hz}\quad(\approx1.8\times10^{-14}\ \mathrm{V^2/Hz},\text{ or }0.13\ \mu\mathrm V/\sqrt{\mathrm{Hz}}),\\
\frac{\overline{i_i^2}}{\Delta f}&=2(1.6\times10^{-19}\ \mathrm C)(5\ \mu\mathrm A+0.05\ \mu\mathrm A)=1.616\times10^{-24}\ \mathrm{A^2/Hz}\approx1.62\times10^{-24}\ \mathrm{A^2/Hz}\quad(\approx1.3\ \mathrm{pA}/\sqrt{\mathrm{Hz}}).
\end{aligned}
$$

The base shot noise flowing through $R+r_b$ accounts for about $90\%$ of $\overline{v_i^2}/\Delta f$, and the 100-kΩ thermal noise about $9\%$; the transistor's own $r_b$ and $1/(2g_m)$ terms are negligible.

### Step 5 — Full collector shot noise, load contribution, and exact check

Retaining the exact collector shot-noise term from Step 3 (which replaces $4kT/(2g_m) = 4.32\times10^{-19}\ \mathrm{V^2/Hz}$ rather than adding to it, and automatically captures the correlation between $i_c/g_m$ and $(i_c/\beta)(R+r_b)$) gives

$$
2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2=2(1.6\times10^{-19}\ \mathrm C)(0.5\ \mathrm{mA})(52\ \Omega+1001\ \Omega)^2=1.774\times10^{-16}\ \mathrm{V^2/Hz}=4kT(10.69\ \mathrm{k\Omega}),
$$

or $\approx 4kT(10.7\ \mathrm{k\Omega})$ ($\approx 1.0\%$ of the total $\overline{v_i^2}/\Delta f$).

Now include the 10-kΩ collector load thermal noise $\overline{i_{RL}^2}/\Delta f = 4kT/R_L$. The midband voltage gain from $v_s$ to $v_o$ is

$$
|A_v|=\frac{g_m R_L r_\pi}{R+r_b+r_\pi}=\frac{\beta R_L}{R+r_b+r_\pi}=\frac{100\times10\ \mathrm{k\Omega}}{105.3\ \mathrm{k\Omega}}=9.50,
$$

so referring the load noise to the shorted input adds

$$
\frac{4kTR_L}{A_v^2}=\frac{4kT}{R_L}\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2=1.841\times10^{-18}\ \mathrm{V^2/Hz}=4kT(110.9\ \Omega)\approx4kT(111\ \Omega),
$$

only $\approx 0.01\%$ of $\overline{v_i^2}/\Delta f$. With the input open, the load adds only $4kT/(\beta^2 R_L) = 1.66\times10^{-28}\ \mathrm{A^2/Hz}$ ($\approx 0.01\%$) to $\overline{i_i^2}/\Delta f$.

Summing all independent physical sources exactly gives

$$
\begin{aligned}
\frac{\overline{v_i^2}}{\Delta f}&=4kT(R+r_b)+2qI_B(R+r_b)^2+2qI_C\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2+\frac{4kT}{R_L}\left(\frac{1}{g_m}+\frac{R+r_b}{\beta}\right)^2\\
&=1.662\times10^{-15}+1.603\times10^{-14}+1.774\times10^{-16}+1.841\times10^{-18}\\
&=1.787\times10^{-14}\ \mathrm{V^2/Hz}\approx1.79\times10^{-14}\ \mathrm{V^2/Hz}\quad(0.134\ \mu\mathrm V/\sqrt{\mathrm{Hz}}),
\end{aligned}
$$

and $\overline{i_i^2}/\Delta f = 2q(I_B + I_C/\beta^2) + 4kT/(\beta^2 R_L) = 1.616\times10^{-24}\ \mathrm{A^2/Hz} \approx 1.62\times10^{-24}\ \mathrm{A^2/Hz}$ ($1.27\ \mathrm{pA}/\sqrt{\mathrm{Hz}}$). The exact $\overline{v_i^2}/\Delta f$ is only $\approx 1.0\%$ above the compact expression in Step 4. Placing 100 kΩ in series raises the input resistance above 100 kΩ, but makes the mean-square equivalent input noise voltage $\overline{v_i^2}/\Delta f$ about $10.8$ times (more than ten times) that of the 100-kΩ resistor alone ($4kTR = 1.66\times10^{-15}\ \mathrm{V^2/Hz}$, corresponding to $\approx 3.3\times$ in rms noise voltage density, $0.134$ vs $0.041\ \mu\mathrm{V}/\sqrt{\mathrm{Hz}}$), because the transistor's base-current shot noise flows through it.
