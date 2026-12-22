# Golden Solution - G289

## Reference answer

$f = 0.05625 \approx 0.0563$ just causes instability; $f \approx 0.0134$ gives a $60^\circ$ phase margin.

Bode plots of $a(j\omega) = 200/[(1+jx)(1+jx/2)(1+jx/4)]$, where $x = \omega/(2\pi \times 1\ \mathrm{MHz})$ is the frequency in MHz:
- Gain: $46.0\ \mathrm{dB}$ ($20\log_{10}200$) flat at low frequency; asymptotes break to $-20\ \mathrm{dB/dec}$ at $1\ \mathrm{MHz}$, $-40\ \mathrm{dB/dec}$ at $2\ \mathrm{MHz}$, and $-60\ \mathrm{dB/dec}$ at $4\ \mathrm{MHz}$. Exact values: $0.1\ \mathrm{MHz}$: $46.0\ \mathrm{dB}$; $1\ \mathrm{MHz}$: $41.8\ \mathrm{dB}$; $1.63\ \mathrm{MHz}$: $37.5\ \mathrm{dB}$; $2\ \mathrm{MHz}$: $35.1\ \mathrm{dB}$; $3.74\ \mathrm{MHz}$: $25.0\ \mathrm{dB}$; $4\ \mathrm{MHz}$: $23.7\ \mathrm{dB}$; $10\ \mathrm{MHz}$: $3.2\ \mathrm{dB}$; $20\ \mathrm{MHz}$: $-14.2\ \mathrm{dB}$.
- Phase: $0^\circ$ at low frequency; $0.1\ \mathrm{MHz}$: $-10.0^\circ$; $1\ \mathrm{MHz}$: $-85.6^\circ$; $1.63\ \mathrm{MHz}$: $-120^\circ$; $2\ \mathrm{MHz}$: $-135^\circ$; $3.74\ \mathrm{MHz}$: $-180^\circ$; $4\ \mathrm{MHz}$: $-184.4^\circ$; $10\ \mathrm{MHz}$: $-231.2^\circ$; $20\ \mathrm{MHz}$: $-250.1^\circ$; approaches $-270^\circ$ as $\omega \to \infty$.

![Open-loop gain in dB versus log frequency with asymptotes breaking at 1, 2, and 4 MHz](/q/G289/solution-gain.svg)

![Open-loop phase versus log frequency, crossing −120° at 1.63 MHz and −180° at 3.74 MHz](/q/G289/solution-phase.svg)

Instability: the phase reaches $-180^\circ$ at $x_{180} = \sqrt{14}\ \mathrm{MHz} \approx 3.74\ \mathrm{MHz}$ ($\omega_{180} = 2\pi\sqrt{14}\ \mathrm{Mrad/s}$), where $|a(jx_{180})| = 200/11.25 = 160/9 \approx 17.8$ ($25.0\ \mathrm{dB}$). The loop gain $|af|$ reaches unity there when $f = 1/|a(jx_{180})| = 11.25/200 = 0.05625 \approx 0.0563$.

$60^\circ$ phase margin: the phase reaches $-120^\circ$ at $x_{120} \approx 1.634\ \mathrm{MHz}$ ($1.63\ \mathrm{MHz}$), where $|a(jx_{120})| \approx 74.85$ ($37.5\ \mathrm{dB}$). Setting $|af| = 1$ there gives $f = 1/74.85 \approx 0.0134$.

## Grading notes

- +2: Bode plots with correct dc gain ($46.0\ \mathrm{dB}$), break points ($1, 2, 4\ \mathrm{MHz}$) and slopes ($-20, -40, -60\ \mathrm{dB/dec}$), phase reaching $-180^\circ$ near $3.74\ \mathrm{MHz}$; $f_{\text{instab}} \approx 0.0563$ ($\pm 5\%$, i.e. $0.053\text{–}0.059$) and $f_{60^\circ} \approx 0.0134$ ($\pm 7\%$, i.e. $0.0124\text{–}0.0143$).
- +1: both $f$ values right with a sketchy or partly missing plot, or one value slightly off from a graphical reading (within $\pm 15\%$).
- 0: plots right but only one of the two $f$ values correct, or right method with a calculation slip in both.
- −2 (asserted as fact): $f$ values from a wrong criterion (e.g. using the phase at the gain crossover of $a$ itself, or $f = 1/|a|$ at $-135^\circ$ for the $60^\circ$ phase margin case), or wrong pole/phase arithmetic giving clearly wrong values.
