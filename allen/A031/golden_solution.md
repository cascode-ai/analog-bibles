# Golden Solution - A031

## Reference answer

$N \approx 252$ squares ($252.3$, length $L \approx 1262\ \mu\mathrm{m}$), $R \approx 12.6\ \mathrm{k\Omega}$, $C \approx 12.6\ \mathrm{pF}$, $A_R = A_C \approx 6.31\times10^3\ \mu\mathrm{m}^2$ ($6308\ \mu\mathrm{m}^2$, total area $\approx 1.26\times10^4\ \mu\mathrm{m}^2$).

Using nominal values ($R_\square = 50\ \Omega/\square$, $W = 5\ \mu\mathrm{m}$, $C_A = 2\ \mathrm{fF/\mu m^2}$, $f_{-3\mathrm{dB}} = 1$ MHz):

- Resistor: $R = N R_\square = 50N\ \Omega$, area $A_R = N W^2 = 25N\ \mu\mathrm{m}^2$.
- Capacitor: $f_{-3\mathrm{dB}} = 1/(2\pi RC) \Rightarrow C = 1/(2\pi N R_\square f_{-3\mathrm{dB}}) = 3.183\times10^{-9}/N$ F, area $A_C = C/C_A = 1.592\times10^6/N\ \mu\mathrm{m}^2$.
- Area minimization: $A(N) = A_R + A_C = 25N + 1.592\times10^6/N\ \mu\mathrm{m}^2$. Setting $dA/dN = 0$ ($d^2A/dN^2 > 0$) gives $A_R = A_C$ and $N = \sqrt{1.592\times10^6/25} = 252.3$ squares.
- Values and areas: $R = 50(252.3) = 12.62\ \mathrm{k\Omega}$, $C = 3.183\times10^{-9}/252.3 = 12.62$ pF, $A_R = A_C = 25(252.3) = 6308\ \mu\mathrm{m}^2$ (for integer $N = 252$, $R = 12.60\ \mathrm{k\Omega}$, $C = 12.63$ pF, $A_R = 6300\ \mu\mathrm{m}^2$, $A_C = 6316\ \mu\mathrm{m}^2$).

## Grading notes

+2: $N \approx 250$ ($\pm 3\%$), $R \approx 12.6\ \mathrm{k\Omega}$, $C \approx 12.6$ pF, each area $\approx 6300\ \mu\mathrm{m}^2$ ($\pm 3\%$), from a correct minimization (derivative, or the equal-area argument). +1: correct optimum with one value slipped (e.g. resistor area computed as $N \times 5\ \mu\mathrm{m}^2$), or correct values with no justification of the minimum. 0: correct area expression but the optimum not found, or an arbitrary $N$ with consistent $R$, $C$ and areas. −2 (asserted as fact): resistor area taken independent of $N$, $\omega$ and $f$ confused (values off by $2\pi$), or an "optimum" that is a maximum.
