# Golden Solution - R177

## Reference answer

### Differential voltage gain

$|A_v|=g_{m1}(r_{O1}\parallel r_{O3})\approx24.4\ \mathrm{V/V}$ using the Table 2.1 Level 1 constant $\lambda_p=0.2\ \mathrm{V^{-1}}$ directly. At equilibrium each saturated branch (and PMOS current-source load biased by $V_b$) carries $I_D=I_{SS}/2=0.5\ \mathrm{mA}$. From Table 2.1, $\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_pC_{ox}\approx38.4\ \mu\mathrm{A/V^2}$, giving $g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}=3.66\ \mathrm{mS}$, $r_{O1}=1/(\lambda_n I_D)=20\ \mathrm{k}\Omega$, and $r_{O3}=1/(\lambda_p I_D)=10\ \mathrm{k}\Omega$. If $\lambda_p$ is instead scaled as $1/L$ from $L=0.5\ \mu\mathrm{m}$ to $L=1\ \mu\mathrm{m}$ ($\lambda_p=0.1\ \mathrm{V^{-1}}$), then $r_{O3}=20\ \mathrm{k}\Omega$ and $|A_v|\approx36.6\ \mathrm{V/V}$.

### Minimum input common-mode voltage

With square-law DC bias and standard CMOS bulk connections (NMOS bulks grounded, PMOS bulks at $V_{DD}$), at $V_P=V_{SB1}=0.4\ \mathrm{V}$ the body-effect threshold is $V_{TH1}=0.786\ \mathrm{V}$ and the NMOS overdrive is $V_{ov1}=0.273\ \mathrm{V}$. Thus $V_{in,CM,min}=V_P+V_{TH1}+V_{ov1}\approx1.46\ \mathrm{V}$ (1.37 V without body effect).

### Maximum output swing

Using the balanced bias to estimate saturation headroom, the NMOS sets the lower limit $V_P+V_{ov1}=0.673\ \mathrm{V}$, and the fixed-bias PMOS sets the upper limit $V_{DD}-V_{ov3}=2.278\ \mathrm{V}$, with $V_{ov3}=\sqrt{2I_D/[\mu_pC_{ox}(W/L)_3]}=0.722\ \mathrm{V}$. The window is $1.61\ \mathrm{V}$ peak-to-peak at each output. The corresponding symmetric differential swing is about $3.21\ \mathrm{V}$ peak-to-peak if the output common-mode level is held near the midpoint, $1.48\ \mathrm{V}$.

## Grading notes

- +2: Gain about 24.4 (±5%) using Table 2.1's fixed $\lambda_p=0.2\ \mathrm{V^{-1}}$, or about 36.6 (±5%) when explicitly scaling $\lambda_p\propto1/L$ ($\lambda_p=0.1\ \mathrm{V^{-1}}$ for $L=1\ \mu\mathrm{m}$); $V_{in,CM,min}$ about 1.46 V; and swing about 1.6 V peak-to-peak at each output (or 3.2 V peak-to-peak differential).
- +1: Neglects body effect in the minimum common-mode level (1.37 V, with the swing limits unchanged), or makes one slip.
- 0: Two of the three parts correct.
- -2 if asserted as fact: Uses $g_{m1}/g_{m3}$ for the gain, uses $V_{DD}$ or $V_{DD}-|V_{THP}|$ for the upper output limit, or computes the PMOS overdrive using $\mu_nC_{ox}$.
