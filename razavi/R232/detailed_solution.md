# Detailed solution - R232

### Establish the NMOS and PMOS reference currents

For a conducting saturated device, use
$$I_D=\tfrac12\beta V_{ov}^2(1+\lambda V_{DS}^{*}),$$
where $V_{DS}^{*}$ is $V_{DS}$ for NMOS and $V_{SD}$ for PMOS, and $V_{ov}$ is the positive overdrive. Thus mirrors scale by their size ratio times the ratio of the two modulation factors. From Table 2.1 (`TOX = 9e-9 m`, `UO = 350 / 100 cm^2/V/s`) with $\varepsilon_{ox}=3.9\varepsilon_0$, $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. Following the textbook convention for unlabeled devices in Fig. 5.8, take $M_1,M_2$ at $(W/L)_N=10/0.5=20$, $M_3$–$M_6$ and the diode-connected PMOS reference at $(W/L)_P=10/0.5=20$, NMOS bulks grounded, and PMOS bulks at $V_{DD}=3\ \mathrm{V}$. Hence $\beta_n=\mu_n C_{ox}(W/L)_N=2.68\ \mathrm{mA/V^2}$ and $\beta_p=\mu_p C_{ox}(W/L)_P=0.768\ \mathrm{mA/V^2}$. First assume all transistors are saturated (verified in the final section).

Write $X=V_X=V_{GS0}$ for the first reference node, $w=V_{SG,\mathrm{ref}}$ for the PMOS reference and $I_B$ for its current. The two reference equations are
$$
I_{REF}=\tfrac12\beta_n(X-V_{TH0})^2(1+\lambda_n X),\qquad
2I_{REF}\frac{1+\lambda_n(V_{DD}-w)}{1+\lambda_n X}
=\tfrac12\beta_p(w-|V_{THP}|)^2(1+\lambda_p w)=I_B.
$$
Taking the positive square root of the first reference equation isolates the overdrive. Keep the previous voltage $X_k$ in the modulation factor to get the fixed-point update

$$X_{k+1}=V_{TH0}+\sqrt{\frac{2I_{REF}}{\beta_n(1+\lambda_n X_k)}}.$$

Start at the zero-modulation diode voltage $X_0=V_{TH0}+\sqrt{2I_{REF}/\beta_n}=0.973179\ \mathrm{V}$. The first update is

$$
X_1=0.7\ \mathrm{V}+
\sqrt{\frac{2(0.100\ \mathrm{mA})}{(2.68\ \mathrm{mA/V^2})[1+(0.1\ \mathrm{V^{-1}})(0.973179\ \mathrm{V})]}}
\simeq0.960784\ \mathrm{V}.
$$

The second update gives $X_2=0.960932\ \mathrm{V}$, and further updates give $X=0.960930\ \mathrm{V}$.

With $X$ known, the NMOS side of the second reference equation gives $I_B$ at a trial $w_k$. Take the positive PMOS overdrive root with the previous modulation factor to update $w$:

$$
I_B(w_k)=2I_{REF}\frac{1+\lambda_n(V_{DD}-w_k)}{1+\lambda_n X},\qquad
w_{k+1}=|V_{THP}|+\sqrt{\frac{2I_B(w_k)}{\beta_p(1+\lambda_p w_k)}}.
$$

Use $w_0=|V_{THP}|+\sqrt{4I_{REF}/\beta_p}=1.521688\ \mathrm{V}$ from $\lambda=0$. Then $I_B(w_0)=209.440\ \mu\mathrm A$ and

$$
w_1=0.8\ \mathrm{V}+
\sqrt{\frac{2(0.209440\ \mathrm{mA})}{(0.768\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.521688\ \mathrm{V})]}}
\simeq1.446651\ \mathrm{V}.
$$

The next update gives $w_2=1.452526\ \mathrm{V}$, and the sequence converges to $w=1.452096\ \mathrm{V}$. Evaluating the NMOS side at that voltage gives

$$
I_B=(200\ \mu\mathrm A)
\frac{1+(0.1\ \mathrm{V^{-1}})(3.000-1.452096)\ \mathrm{V}}{1+(0.1\ \mathrm{V^{-1}})(0.960930\ \mathrm{V})}
\simeq210.710\ \mu\mathrm A.
$$

The drain of the two-times NMOS is $V_{DD}-w=1.547904\ \mathrm{V}$, above its $X-V_{TH0}=0.260930\ \mathrm{V}$ overdrive.

### Solve the two coupled drain and source balances

Define $p=V_P$ and $s=V_{SD3}=V_{DD}-V_{D3}$. Each diode load and its parallel PMOS mirror output share that same $V_{SD}$, but their gate biases differ. With the tail treated as saturated, the mirror and KCL equations are
$$
\begin{aligned}
I_T(p)&=5I_{REF}\frac{1+\lambda_n p}{1+\lambda_n X},\\
I_5(s)&=I_B\frac{1+\lambda_p s}{1+\lambda_p w},\\
I_3(s)&=\tfrac12\beta_p(s-|V_{THP}|)^2(1+\lambda_p s),\\
I_3(s)+I_5(s)&=I_T(p)/2.
\end{aligned}
$$
Equal inputs and matched branches give $I_{D1}=I_{D2}=I_T/2$. Including NMOS body effect and the input drain voltage, the input current equation is
$$
V_{TH1}(p)=V_{TH0}+\gamma(\sqrt{2|\phi_F|+p}-\sqrt{2|\phi_F|}),\qquad
\tfrac12\beta_n[V_{in,CM}-p-V_{TH1}(p)]^2[1+\lambda_n(V_{DD}-s-p)]=I_T(p)/2.
$$
To iterate, hold the current and modulation factors at their trial values while solving for the positive overdrive in each balance. Update the drain voltage first, then the source voltage. In the input modulation factor, use the updated $s_{k+1}$ and the previous $p_k$:

$$
\begin{aligned}
s_{k+1}&=|V_{THP}|+\sqrt{\frac{2[I_T(p_k)/2-I_5(s_k)]}{\beta_p(1+\lambda_p s_k)}},\\
p_{k+1}&=V_{in,CM}-V_{TH1}(p_k)
-\sqrt{\frac{I_T(p_k)}{\beta_n[1+\lambda_n(V_{DD}-s_{k+1}-p_k)]}} .
\end{aligned}
$$

Start from the zero-modulation ($\lambda=0$) baseline: with $I_{T0}=5I_{REF}=500\ \mu\mathrm A$, $I_{B0}=2I_{REF}=200\ \mu\mathrm A$, and $I_{D3,0}=I_{T0}/2-I_{B0}=50\ \mu\mathrm A$, solving $V_{in,CM}-p_0=V_{TH1}(p_0)+\sqrt{I_{T0}/\beta_n}$ gives $p_0\approx0.137\ \mathrm{V}$, and $s_0=|V_{THP}|+\sqrt{2(50\ \mu\mathrm A)/\beta_p}=1.160844\ \mathrm{V}$. The mirror equations give $I_T(p_0)=462.415\ \mu\mathrm A$ and $I_5(s_0)=201.199\ \mu\mathrm A$. The body-effect law gives $V_{TH1}(p_0)=0.731342\ \mathrm{V}$. The first round gives

$$
\begin{aligned}
s_1&=0.8\ \mathrm{V}+
\sqrt{\frac{2(0.462415/2-0.201199)\ \mathrm{mA}}{(0.768\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.160844\ \mathrm{V})]}}
\simeq1.051840\ \mathrm{V},\\
p_1&=1.3\ \mathrm{V}-0.731342\ \mathrm{V}
-\sqrt{\frac{0.462415\ \mathrm{mA}}{(2.68\ \mathrm{mA/V^2})[1+(0.1\ \mathrm{V^{-1}})(1.811160\ \mathrm{V})]}}
\simeq0.186448\ \mathrm{V}.
\end{aligned}
$$

Here $1.811160\ \mathrm{V}=V_{DD}-s_1-p_0$ is the input drain–source voltage used in the update. The second round gives $(p_2,s_2)=(0.173564,\ 1.073224)\ \mathrm{V}$. Continuing gives $p=0.176201\ \mathrm{V}$ and $s=1.069605\ \mathrm{V}$, with positive overdrives.

Substitute the converged voltages in the mirror ratios and subtract the current of $M_5$ from half the tail current:

$$
\begin{aligned}
I_T&=(500\ \mu\mathrm A)
\frac{1+(0.1\ \mathrm{V^{-1}})(0.176201\ \mathrm{V})}{1+(0.1\ \mathrm{V^{-1}})(0.960930\ \mathrm{V})}
\simeq464.203\ \mu\mathrm A,\\
I_5&=(210.7103\ \mu\mathrm A)
\frac{1+(0.2\ \mathrm{V^{-1}})(1.069605\ \mathrm{V})}{1+(0.2\ \mathrm{V^{-1}})(1.452096\ \mathrm{V})}
\simeq198.219\ \mu\mathrm A,\\
I_3&=(464.203/2-198.219)\ \mu\mathrm A\simeq33.883\ \mu\mathrm A.
\end{aligned}
$$

The symmetric right side gives $I_{D4}=I_{D3}$. KCL checks as $198.219+33.883\approx464.203/2$ in microamperes. Channel-length modulation reduces the tail ratio because its drain voltage is below $X$. The residual load current changes by about $32\%$ because it is the difference between two much larger currents.

### Check the device regions

At the calculated point $V_{DS1}=V_{DD}-s-p=1.754\ \mathrm{V}>0.384\ \mathrm{V}$, the input overdrive. Also $V_{SD5}=s=1.070\ \mathrm{V}>w-|V_{THP}|=0.652\ \mathrm{V}$. The on diode-connected devices satisfy saturation. The tail is the exception: $p=0.1762\ \mathrm{V}<X-V_{TH0}=0.2609\ \mathrm{V}$.

For a triode check, extend the same linear modulation factor to the tail's triode current law and replace only $I_T(p)$ by
$$I_T(p)=5\beta_n\big[(X-V_{TH0})p-p^2/2\big](1+\lambda_n p).$$
The same balances give $p=0.188965\ \mathrm{V}$, $I_T=429.43\ \mu\mathrm A$, $I_{D3}=I_{D4}=18.72\ \mu\mathrm A$, and unchanged PMOS reference current $I_B=210.71\ \mu\mathrm A$. The tail is within triode, and $V_{DS1}\approx1.810\ \mathrm{V}$ and $V_{SD5}\approx1.002\ \mathrm{V}$ still satisfy the other saturation conditions. This self-consistent alternative uses the stated extension of the triode model.
