# Golden Solution - G067

## Reference answer

For the CE-CB cascode in Fig. 1, Q1's emitter is grounded, Q1's collector drives the emitter of Q2, and Q2's base is at ac ground. Both transistors are modeled in forward-active operation with the hybrid-\(\pi\) model and \(r_o\) retained.

\[
g_m=\frac{I_C}{V_T}
=\frac{250\,\mu\mathrm{A}}{26\,\mathrm{mV}}
=9.62\,\mathrm{mA/V},\qquad
r_\pi=\frac{\beta_0}{g_m}=20.8\,\mathrm{k}\Omega,\qquad
r_o=\frac{V_A}{I_C}=520\,\mathrm{k}\Omega .
\]

Thus
\[
R_i=r_{\pi1}\approx 20.8\,\mathrm{k}\Omega .
\]

For the short-circuit transconductance, the usual cascode approximation gives
\[
G_m\approx g_{m1}=9.6\,\mathrm{mA/V}.
\]
Including the finite \(\beta_0\) of Q2 and the small \(r_{o1}\) current division gives
\[
\alpha_0=\frac{\beta_0}{\beta_0+1}=0.9950,\qquad
r_{e2}=\frac{r_{\pi2}}{\beta_0+1}
=\frac{\alpha_0}{g_{m2}}=103.5\,\Omega ,
\]
\[
G_m\approx
g_{m1}\alpha_0\frac{r_{o1}}{r_{o1}+r_{e2}}
=9.57\,\mathrm{mA/V}.
\]

With the input set to zero, \(r_{o1}\) is the emitter-degeneration resistance for Q2. Let
\[
R_E=r_{o1},\qquad
p=R_E\parallel r_{\pi2}=20.0\,\mathrm{k}\Omega .
\]
The output resistance looking into Q2's collector is
\[
R_o=r_{o2}\left[1+g_{m2}p\right]+p
\]
\[
=(520\,\mathrm{k}\Omega)(1+192.3)+20.0\,\mathrm{k}\Omega
\approx 100.5\,\mathrm{M}\Omega .
\]
The often-used approximation that drops the small final \(p\) term gives the same stated precision. Since \(g_{m2}r_{o1}/\beta_0=25\), the result is close to the finite-\(\beta_0\) limit \(\beta_0 r_{o2}=104\,\mathrm{M}\Omega\).

For an ideal infinite-resistance load,
\[
A_{vo}=-G_mR_o
\approx -(9.57\,\mathrm{mA/V})(100.5\,\mathrm{M}\Omega)
\approx -9.6\times 10^5 .
\]
Using \(G_m\approx g_{m1}\) gives \(-9.7\times10^5\). The negative sign is due to inversion by the CE input stage.

## Grading notes

+2: Award full credit for \(R_i\approx20.8\,\mathrm{k}\Omega\), \(G_m\approx9.6\,\mathrm{mA/V}\), \(R_o\) between \(100\) and \(105\,\mathrm{M}\Omega\), and a negative \(A_{vo}\) with \(\lvert A_{vo}\rvert\) between \(9.5\times10^5\) and \(1.01\times10^6\). Either the finite-\(\beta_0\) result or the \(\beta_0r_{o2}\) approximation is acceptable.
