An NMOS current source with $I_D=0.5\ \mathrm{mA}$ must operate with drain-source voltages as low as $0.4\ \mathrm{V}$. If the minimum required output impedance is $20\ \mathrm{k\Omega}$, determine the width and length of the device. Calculate the gate-source, gate-drain, and drain-substrate capacitance if the device is folded as in Fig. 2.33 and $E=3\ \mu\mathrm{m}$.

### Textbook defaults

Unless otherwise stated, use the device data shown in Table 2.1 and assume $V_{DD}=3\ \mathrm{V}$ where necessary.

| Parameter | NMOS (Table 2.1) | Meaning |
| --- | --- | --- |
| LEVEL | 1 | SPICE model level |
| VTO | $0.7\ \mathrm{V}$ | Threshold voltage with zero $V_{SB}$ |
| GAMMA | $0.45\ \mathrm{V}^{1/2}$ | Body-effect coefficient |
| PHI | $0.9\ \mathrm{V}$ | $2\Phi_F$ |
| NSUB | $9\times10^{14}\ \mathrm{cm}^{-3}$ | Substrate doping |
| LD | $0.08\times10^{-6}\ \mathrm{m}$ | Source/drain side diffusion |
| UO | $350\ \mathrm{cm}^2/(\mathrm{V}\cdot\mathrm{s})$ | Channel mobility |
| LAMBDA | $0.1\ \mathrm{V}^{-1}$ | Channel-length modulation coefficient |
| TOX | $9\times10^{-9}\ \mathrm{m}$ | Gate-oxide thickness |
| PB | $0.9\ \mathrm{V}$ | Source/drain junction built-in potential |
| CJ | $0.56\times10^{-3}\ \mathrm{F/m}^2$ | Source/drain bottom-plate junction capacitance per unit area |
| CJSW | $0.35\times10^{-11}\ \mathrm{F/m}$ | Source/drain sidewall junction capacitance per unit length |
| MJ | $0.45$ | Exponent in CJ equation |
| MJSW | $0.2$ | Exponent in CJSW equation |
| CGDO | $0.4\times10^{-9}\ \mathrm{F/m}$ | Gate-drain overlap capacitance per unit width |
| JS | $1.0\times10^{-8}\ \mathrm{A/m}^2$ | Source/drain leakage current per unit area |
