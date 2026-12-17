# Golden Solution - A040

## Reference answer

Since thermal noise ($e_{\mathrm{th}} = 100\ \mathrm{nV/\sqrt{Hz}}$) and $1/f$ noise (corner $f_c = 10{,}000\ \mathrm{Hz} = 10\ \mathrm{kHz}$) are uncorrelated, their mean-square spectral densities add:

$$
e_n^2(f) = e_{\mathrm{th}}^2\left(1 + \frac{f_c}{f}\right), \qquad e_n(f) = 100\ \mathrm{nV/\sqrt{Hz}}\,\sqrt{1 + \frac{10^4\ \mathrm{Hz}}{f}}.
$$

- Log–log asymptotes: flat at $100\ \mathrm{nV/\sqrt{Hz}}$ for $f \gg 10\ \mathrm{kHz}$, and rising as $f^{-1/2}$ (slope $-1/2\ \text{decade/decade}$, i.e. $-10\ \mathrm{dB/decade}$) for $f \ll 10\ \mathrm{kHz}$; the asymptotes intersect at $(10\ \mathrm{kHz},\ 100\ \mathrm{nV/\sqrt{Hz}})$.
- Key values of $e_n(f)$: $10.0\ \mu\mathrm{V/\sqrt{Hz}}$ at $1\ \mathrm{Hz}$, $3.16\ \mu\mathrm{V/\sqrt{Hz}}$ at $10\ \mathrm{Hz}$, $1.00\ \mu\mathrm{V/\sqrt{Hz}}$ at $100\ \mathrm{Hz}$, $332\ \mathrm{nV/\sqrt{Hz}}$ at $1\ \mathrm{kHz}$, $141\ \mathrm{nV/\sqrt{Hz}}$ ($+3\ \mathrm{dB}$) at $10\ \mathrm{kHz}$, $105\ \mathrm{nV/\sqrt{Hz}}$ at $100\ \mathrm{kHz}$, and $\to 100\ \mathrm{nV/\sqrt{Hz}}$ for $f \ge 1\ \mathrm{MHz}$.
- Mean-square equivalent $e_n^2(f)$: flat at $10^{-14}\ \mathrm{V^2/Hz}$ above $10\ \mathrm{kHz}$, rising at $-1\ \text{decade/decade}$ below $10\ \mathrm{kHz}$ ($2\times 10^{-14}$ at $10\ \mathrm{kHz}$, $1.1\times 10^{-13}$ at $1\ \mathrm{kHz}$, $10^{-10}\ \mathrm{V^2/Hz}$ at $1\ \mathrm{Hz}$).

![Log–log plot of noise voltage spectral density showing a −1/2-slope 1/f region below 10 kHz, 141 nV per root-hertz at the 10 kHz corner, and a 100 nV per root-hertz thermal floor above 10 kHz](/q/A040/solution-curves.svg)

## Grading notes

+2: correct shape (flat white region at 100 nV/√Hz, 1/f region below 10 kHz) with the correct slope for the quantity plotted (−1/2 decade/decade for V/√Hz, −1 decade/decade for V²/Hz) and the corner at 10 kHz; a few labelled values or the 3-dB rise at the corner are pluses. +1: correct shape and corner with the slope not quantified, or one value inconsistent. 0: only a qualitative description ("1/f at low frequency, flat at high"). −2 (asserted as fact): the 1/f region placed above the corner, a slope of −1 decade/decade applied to the V/√Hz density, or the noise falling to zero above the corner.
