# Golden Solution - R177

## Reference answer

### Differential voltage gain

$|A_v|=g_{m1}(r_{O1}\parallel r_{O3})\approx24.4\ \mathrm{V/V}$. At $I_D=I_{SS}/2=0.5\ \mathrm{mA}$, $g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}=3.66\ \mathrm{mS}$. From $r_O=1/(\lambda I_D)$, $r_{O1}=20\ \mathrm{k}\Omega$ and $r_{O3}=10\ \mathrm{k}\Omega$.

### Minimum input common-mode voltage

With square-law DC bias, at $V_P=V_{SB1}=0.4\ \mathrm{V}$ the body-effect threshold is $V_{TH1}=0.786\ \mathrm{V}$ and the NMOS overdrive is $V_{ov1}=0.273\ \mathrm{V}$. Thus $V_{in,CM,min}=V_P+V_{TH1}+V_{ov1}\approx1.46\ \mathrm{V}$ (1.37 V without body effect).

### Maximum output swing

Using the balanced bias to estimate saturation headroom, the NMOS sets the lower limit $V_P+V_{ov1}=0.673\ \mathrm{V}$, and the fixed-bias PMOS sets the upper limit $V_{DD}-V_{ov3}=2.278\ \mathrm{V}$, with $V_{ov3}=\sqrt{2I_D/[\mu_pC_{ox}(W/L)_3]}=0.722\ \mathrm{V}$. The window is $1.61\ \mathrm{V}$ peak-to-peak at each output. The corresponding symmetric differential swing is about $3.21\ \mathrm{V}$ peak-to-peak if the output common-mode level is held near the midpoint, $1.48\ \mathrm{V}$.

## Grading notes

- +2: Gain about 24.4 (±5%), $V_{in,CM,min}$ about 1.46 V, and swing about 1.6 V peak-to-peak at each output (or 3.2 V peak-to-peak differential).
- +1: Neglects body effect in the minimum common-mode level (1.37 V, with the swing limits unchanged), explicitly rescales $\lambda_p$ as $1/L$ ($\lambda_p=0.1\ \mathrm{V^{-1}}$, gain about 36.6), or makes one slip. The specified $\lambda_p$ applies to the given length for full credit.
- 0: Two of the three parts correct.
- -2 if asserted as fact: Uses $g_{m1}/g_{m3}$ for the gain, uses $V_{DD}$ or $V_{DD}-|V_{THP}|$ for the upper output limit, or computes the PMOS overdrive using $\mu_nC_{ox}$.
