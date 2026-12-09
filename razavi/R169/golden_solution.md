# Golden Solution - R169


**Model and parameter assumptions.** The main result uses the Chapter 4 hand model with matched input devices in saturation, omitting input-device \(r_{O1,2}\) and \(g_{mb1,2}\), while retaining \(R_{SS}=1/(\lambda I_{SS})=10\ \mathrm{k}\Omega\). From Table 2.1, \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\) for \(t_{ox}=9\times10^{-9}\ \mathrm m\), giving \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\), rounded to \(134\ \mu\mathrm{A/V^2}\) below. With \(V_{TO}=0.7\ \mathrm V\), \(\gamma=0.45\ \mathrm{V^{1/2}}\), \(\phi=0.9\ \mathrm V\), and \(V_{in,CM}=1.5\ \mathrm V\), the DC source node is \(V_P\simeq0.434\ \mathrm V\), above the tail overdrive \(0.386\ \mathrm V\), and the drain node is about \(2.0\ \mathrm V\), supporting saturation.

## Reference answer

Use the small-signal model with matched input MOSFETs in saturation and $I_{SS}$ the tail current. The transconductance, tail resistance, and two gains are

$$
g_m=\sqrt{2\mu_n C_{ox}(W/L)(I_{SS}/2)}\approx3.66\ \mathrm{mS},
\qquad
R_{SS}\approx\frac{1}{\lambda I_{SS}}=10\ \mathrm{k}\Omega,
\qquad
\Delta R_D=0.005R_D=10\ \Omega.
$$

$$
|A_{DM}|=g_m(R_D+\Delta R_D/2)\approx7.34,\qquad
|A_{CM-DM}|=\frac{g_m\Delta R_D}{1+2g_mR_{SS}}\approx4.93\times10^{-4}.
$$

$$
\mathrm{CMRR}=\frac{|A_{DM}|}{|A_{CM-DM}|}
=\frac{R_D+\Delta R_D/2}{\Delta R_D}(1+2g_mR_{SS})
\approx1.49\times10^4\quad(83.45\ \mathrm{dB}).
$$

A self-consistent solution that also includes the Table 2.1 input-device values \(r_{O1,2}=20\ \mathrm{k\Omega}\) and \(g_{mb}\simeq0.713\ \mathrm{mS}\) gives \(\mathrm{CMRR}\simeq1.80\times10^4\) (85.1 dB), and is accepted with full credit alongside the hand-model result.

## Grading notes

- +2. Obtain 14,000–15,500 (82.9–83.8 dB) with correct gain expressions, or about 18,000 (85.1 dB) from a self-consistent full Table 2.1 input-device model. Both models receive full credit. The approximation $|A_{DM}|\approx g_mR_D$ is sufficient.
- +1. Make one small numerical slip with a result within ±25%.
- 0. Give the correct formula with a gross numerical error.
- -2. Assert a CMRR based on the symmetric pair's single-ended common-mode gain $R_D/(2R_{SS})$, omit $1+2g_mR_{SS}$ (giving about 200), or use a wrong formula for $R_{SS}$.
