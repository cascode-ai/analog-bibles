# Golden Solution - R176

## Reference answer

### Differential voltage gain

$|A_v|=g_{m1}/(g_{m3}+1/r_{O1}+1/r_{O3})\approx 2.38\ \mathrm{V/V}$, or $2.64\ \mathrm{V/V}$ for $\lambda=0$. From Table 2.1 ($t_{ox}=9\ \mathrm{nm}$, $C_{ox}=3.9\varepsilon_0/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_n C_{ox}\approx 134\ \mu\mathrm{A/V^2}$, $\mu_p C_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$) at $I_D=I_{SS}/2=0.5\ \mathrm{mA}$, $g_m=\sqrt{2\mu C_{ox}(W/L)I_D}$ gives $g_{m1}=3.66\ \mathrm{mS}$ and $g_{m3}=1.386\ \mathrm{mS}$. Using standard CMOS bulk connections (NMOS bulks to ground, PMOS bulks to $V_{DD}$) and applying Table 2.1 $\lambda_n=0.1\ \mathrm{V^{-1}}$ and $\lambda_p=0.2\ \mathrm{V^{-1}}$ directly to the given lengths, $r_O=1/(\lambda I_D)$ gives $r_{O1}=20\ \mathrm{k}\Omega$ and $r_{O3}=10\ \mathrm{k}\Omega$.

### Minimum input common-mode voltage

With square-law DC bias and NMOS bulks tied to ground so $V_{SB1}=V_P=0.4\ \mathrm{V}$, $V_{ov1}=0.273\ \mathrm{V}$, and the body-effect threshold $V_{TH1}=0.786\ \mathrm{V}$, $V_{in,CM,min}=V_P+V_{TH1}+V_{ov1}\approx1.46\ \mathrm{V}$ (1.37 V without body effect).

### Maximum output swing

Each output spans approximately $1.18$–$2.20\ \mathrm{V}$, or $1.02\ \mathrm{V}$ peak-to-peak. The differential output reaches $\pm1.02\ \mathrm{V}$, or $2.04\ \mathrm{V}$ peak-to-peak. The endpoints follow from $V_{\mathrm{out}}=V_{DD}-|V_{THP}|-\sqrt{2I_D/\beta_p}$ with $0\le I_D\le I_{SS}$ and $\beta_p=\mu_pC_{ox}(W/L)_3=1.92\ \mathrm{mA/V^2}$. The limiting voltage approached at cutoff is $2.20\ \mathrm{V}$. The lowest output stays above the conducting NMOS saturation limit, at most $0.853\ \mathrm{V}$ up to full current steering.

## Grading notes

- +2: Gain about 2.4 (or 2.64 for $\lambda=0$; also accept $|A_v|\approx 2.47\ \mathrm{V/V}$ if $\lambda_p$ is scaled as $\lambda\propto 1/L$ for $L_{3,4}=1\ \mu\mathrm{m}$ to $\lambda_p=0.1\ \mathrm{V^{-1}}$ and $r_{O3}=20\ \mathrm{k}\Omega$), minimum input common-mode voltage about 1.46 V with body effect, and diode-limited swing of about 1.18–2.20 V at each output (about 1 V peak-to-peak single-ended or 2 V peak-to-peak differential).
- +1: Neglects body effect in the common-mode calculation (1.37 V) with the rest correct, or makes one numerical slip.
- 0: Correct gain and minimum common-mode level, but uses $V_{DD}-|V_{THP}|$ and $V_{in,CM}-V_{TH1}$ as the swing endpoints (about 1.53 V per output) without checking the attainable diode current.
- -2 if asserted as fact: Uses an incorrect gain formula such as $g_{m1}(r_{O1}\parallel r_{O3})\approx24$, allows the output to reach $V_{DD}$, or omits the 0.4 V tail headroom from the minimum common-mode level.
- Accept the DC model $I_D=\tfrac12\beta V_{ov}^2(1+\lambda V_{DS})$ using $V_{SD}$ for PMOS and current magnitudes. It gives $|V_{GS3}|\approx1.44\ \mathrm{V}$, $V_{in,CM,min}\approx1.445\ \mathrm{V}$, gain magnitude about 2.25–2.3, and a diode-limited range of about 1.32–2.20 V per output (differential peaks of about $\pm0.88\ \mathrm{V}$). Apply the same grading scale.
