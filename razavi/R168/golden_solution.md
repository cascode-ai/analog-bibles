# Golden Solution - R168


**Model and parameter assumptions.** The main result uses the Chapter 4 hand model with matched input devices in saturation, omitting input-device \(r_{O1,2}\) and \(g_{mb1,2}\), while retaining the tail output resistance \(R_{SS}=1/(\lambda I_{SS})=10\ \mathrm{k}\Omega\). From Table 2.1, \(C_{ox}\simeq3.9\epsilon_0/t_{ox}=3.837\ \mathrm{fF/\mu m^2}\) for \(t_{ox}=9\times10^{-9}\ \mathrm m\), so \(\mu_nC_{ox}=134.29\ \mu\mathrm{A/V^2}\), rounded to \(134\ \mu\mathrm{A/V^2}\) below. With \(V_{TO}=0.7\ \mathrm V\), \(\gamma=0.45\ \mathrm{V^{1/2}}\), \(\phi=0.9\ \mathrm V\), and \(V_{in,CM}=1.5\ \mathrm V\), the DC source node is \(V_P\simeq0.434\ \mathrm V\), which is above the tail overdrive \(0.386\ \mathrm V\); the drain node is about \(2.0\ \mathrm V\), so the saturation assumption is self-consistent.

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

For the differential signal and common-mode noise, multiply each peak-to-peak input by its respective gain:

$$
V_{o,\mathrm{signal,pp}}\approx |A_{DM}|(10\ \mathrm{mV})\approx73.4\ \mathrm{mV},
\qquad
V_{o,\mathrm{noise,pp}}=|A_{CM-DM}|(100\ \mathrm{mV})\approx49.3\ \mu\mathrm V.
$$

Their amplitude ratio is $\mathrm{SNR}\approx1.49\times10^3$ ($20\log_{10}\mathrm{SNR}\approx63.45\ \mathrm{dB}$).

For comparison, a self-consistent small-signal solution that also includes the Table 2.1 input-device values \(r_{O1,2}=20\ \mathrm{k\Omega}\) and \(g_{mb}\simeq0.713\ \mathrm{mS}\) gives \(|A_{DM}|\simeq6.67\), \(|A_{CM-DM}|\simeq3.71\times10^{-4}\), and \(\mathrm{SNR}\simeq1.80\times10^3\) (65.1 dB). This is accepted alongside the hand-model result.

## Grading notes

- +2. Obtain an SNR of about 1,400–1,600 (about 63–64 dB) using the hand model, or about $1.80\times10^3$ (65.1 dB) with a self-consistent full Table 2.1 input-device model. Both self-consistent models receive full credit.
- +1. Use the correct method with one slip and a result within ±25%, or report the linear ratio and dB conversion inconsistently.
- 0. Give the correct differential gain and conversion formula with a major numerical error, or calculate only the CMRR.
- -2. Assert a noise gain based on the symmetric pair's single-ended common-mode gain $R_D/(2R_{SS})$, use a wrong formula for $R_{SS}$ such as $\lambda/I_D$, or claim the output SNR equals the input ratio of 0.1.
