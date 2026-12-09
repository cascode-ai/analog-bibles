# Golden Solution - R175

## Reference answer

Assuming all transistors are saturated and following the standard Chapter 4 small-signal model (neglecting channel-length modulation and body effect in $M_1$–$M_4$, and retaining $\lambda$ only for $R_{SS}$), the CMRR is approximately $2.19\times10^3$, or $66.8\ \mathrm{dB}$.

- From Table 2.1 ($U_{On}=350\ \mathrm{cm^2/V/s}$, $U_{Op}=100\ \mathrm{cm^2/V/s}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}\approx 3.84\ \mathrm{fF/\mu m^2}$, $\mu_nC_{ox}\approx 134\ \mu\mathrm{A/V^2}$, and $\mu_pC_{ox}\approx 38.4\ \mu\mathrm{A/V^2}$. Each branch carries $I_{SS}/2=0.25\ \mathrm{mA}$. Using $g_m=\sqrt{2\mu C_{ox}(W/L)I_D}$, $g_{m1}=2.59\ \mathrm{mS}$ and the diode loads have $R_3=1/g_{m3}=1.614\ \mathrm{k}\Omega$, $R_4=1/g_{m4}=1.539\ \mathrm{k}\Omega$. Their difference $\Delta R=R_3-R_4=75.1\ \Omega$ is about 4.8% of their average. The tail resistance is $R_{SS}=1/(\lambda I_{SS})=20\ \mathrm{k}\Omega$.
- For differential output, the differential-input gain magnitude is $|A_{DM}|=g_{m1}(R_3+R_4)/2=4.08$. The common-mode input produces $|A_{CM-DM}|=g_{m1}\Delta R/(1+2g_{m1}R_{SS})=1.86\times10^{-3}$.
- $\mathrm{CMRR}=|A_{DM}|/|A_{CM-DM}|$.

## Grading notes

- +2: 2,000–2,400 (about 66–67.6 dB), with about 4.8% load-resistance mismatch from $g_m\propto\sqrt W$ at equal currents and $R_{SS}=20\ \mathrm{k}\Omega$.
- +1: Uses a 10% load-resistance mismatch (CMRR about 1,050–1,100) with otherwise correct reasoning, or makes one slip.
- 0: Correct structure with a gross numerical error.
- -2 if asserted as fact: $M_4$ carries 10% more current, the CMRR is infinite, or the tail factor $1+2g_{m1}R_{SS}$ is omitted.
