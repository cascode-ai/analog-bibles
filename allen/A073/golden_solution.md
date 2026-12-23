# Golden Solution - A073

## Reference answer

$$\frac{v_{out}}{v_{in}}(j\omega) = \frac{1}{1 + j f / f_{-3\mathrm{dB}}}, \qquad f_{-3\mathrm{dB}} \approx 8.44\ \mathrm{MHz}\quad (r_{ON} \approx 9.43\ \mathrm{k\Omega}).$$

- **Operating point & threshold voltage:** The 2 pF load draws no dc current, so $I_D = 0$, $V_{DS} = 0$ (nonsaturation region), and $V_{SB} = V_{DC} = 3\ \mathrm{V}$. Including body effect, $V_T = 0.7 + 0.4(\sqrt{3.7} - \sqrt{0.7}) = 1.135\ \mathrm{V}$. With the gate at $4.5\ \mathrm{V}$, $V_{GS} = 4.5 - 3 = 1.5\ \mathrm{V}$ and $V_{GS} - V_T = 0.365\ \mathrm{V} > 0$ (versus $0.865\ \mathrm{V}$ with $5\ \mathrm{V}$ on the gate).
- **ON resistance & corner frequency:** Using unrounded intermediate values ($V_{GS} - V_T = 0.36525\ \mathrm{V}$),
  $$r_{ON} = \frac{1}{K'(W/L)(V_{GS} - V_T)} = \frac{1}{(110\ \mu\mathrm{A/V^2})(2.64)(0.36525\ \mathrm{V})} = 9.43\ \mathrm{k\Omega},$$
  $$f_{-3\mathrm{dB}} = \frac{1}{2\pi r_{ON} C_L} = \frac{1}{2\pi (9.428\ \mathrm{k\Omega})(2\ \mathrm{pF})} = 8.44\ \mathrm{MHz}$$
  (equivalently $20\ \mathrm{MHz} \times 0.36525 / 0.86525 = 8.44\ \mathrm{MHz}$, lower by a factor of $2.37$).
- **Bode diagram:** The magnitude is flat at $0\ \mathrm{dB}$ up to $8.44\ \mathrm{MHz}$ (exact $-3.0\ \mathrm{dB}$ at $8.44\ \mathrm{MHz}$) and then falls at $-20\ \mathrm{dB/decade}$ ($-20\ \mathrm{dB}$ at $84.4\ \mathrm{MHz}$, $-26\ \mathrm{dB}$ at $169\ \mathrm{MHz}$); the asymptotic curve is the original $20\ \mathrm{MHz}$ curve shifted left in frequency by a factor of $2.37$. The phase runs from $0^\circ$ to $-90^\circ$, passing $-45^\circ$ at $8.44\ \mathrm{MHz}$.

![Bode magnitude: 0 dB to 8.44 MHz, −3 dB at the corner, then −20 dB/decade, reaching −20 dB at 84.4 MHz; the original 20 MHz asymptotes shown dashed for comparison](/q/A073/solution-curves.svg)

![Bode phase: from 0° to −90°, passing −45° at 8.44 MHz; the original 20 MHz response shown dashed](/q/A073/solution-phase.svg)

## Grading notes

+2: single-pole transfer function $v_{out}/v_{in} = 1/(1 + j f/f_{-3\mathrm{dB}})$ with corner frequency $8.0$–$8.9\ \mathrm{MHz}$ from the reduced overdrive (body effect included, $r_{ON} \approx 9.43\ \mathrm{k\Omega}$), and a Bode magnitude sketch showing a $0\ \mathrm{dB}$ flat region and $-20\ \mathrm{dB/decade}$ roll-off above $f_{-3\mathrm{dB}}$ (phase plot $0^\circ \to -90^\circ$ with $-45^\circ$ at $f_{-3\mathrm{dB}}$ is a plus but optional). +1: correct single-pole response and corner frequency with the Bode plot omitted or only described loosely, or a small arithmetic/rounding slip with the body effect and method right. 0: body effect ignored ($V_T = V_{T0} = 0.7\ \mathrm{V}$, giving $f_{-3\mathrm{dB}} \approx 12.3\ \mathrm{MHz}$ from $0.8/1.3$ overdrive scaling or $\approx 18.5\ \mathrm{MHz}$ from direct $r_{ON} \approx 4.30\ \mathrm{k\Omega}$), or correct $r_{ON}$ ($\approx 9.43\ \mathrm{k\Omega}$) with no frequency response given. −2 (asserted as fact): a corner frequency higher than $20\ \mathrm{MHz}$, a change in the low-frequency ($0\ \mathrm{dB}$) gain, a second-order roll-off ($-40\ \mathrm{dB/decade}$), or scaling the bandwidth directly by the gate-voltage ratio $4.5/5$ ($18.0\ \mathrm{MHz}$).
