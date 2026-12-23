# Golden Solution - A214

## Reference answer

$SR^- = -4\ \mathrm{V/\mu s}$.

- For a large negative input step (down to $v_{IN} = -2.5\ \mathrm{V}$) while $C_L$ initially holds $v_{OUT} = 0\ \mathrm{V}$, the enhancement-mode NMOS M1 has $V_{GS1} = v_{IN} - v_{OUT} = -2.5\ \mathrm{V} < 0 < V_T$ (with $V_{DS1} = +2.5\ \mathrm{V} > 0$), so M1 cuts off ($i_{D1} = 0$) and cannot sink current.
- At $v_{OUT} = 0\ \mathrm{V}$, the current in the $10\ \mathrm{k\Omega}$ load resistor is $v_{OUT}/R_L = 0$, so the ideal $200\ \mu\mathrm{A}$ current sink alone discharges the $50\ \mathrm{pF}$ capacitor:

$$
SR^- = \left.\frac{dv_{OUT}}{dt}\right|_{v_{OUT}=0} = -\frac{I_Q}{C_L} = -\frac{200\ \mu\mathrm{A}}{50\ \mathrm{pF}} = -4\times10^{6}\ \mathrm{V/s} = -4\ \mathrm{V/\mu s}.
$$

## Grading notes

+2: $-4\ \mathrm{V/\mu s}$ (or $4\ \mathrm{V/\mu s}$ clearly stated as the falling/negative slew rate magnitude), showing that M1 cuts off and only the $200\ \mu\mathrm{A}$ current sink discharges the $50\ \mathrm{pF}$ capacitor at $v_{OUT} = 0\ \mathrm{V}$. +1: correct method with a unit-conversion slip (e.g., $-4\times 10^6\ \mathrm{V/s}$ left unconverted to $\mathrm{V/\mu s}$, or an isolated metric-prefix slip) or an explicit wrong sign ($+4\ \mathrm{V/\mu s}$ treated as rising). 0: correctly identifies that M1 turns off and sets up $SR^- = -I_Q/C_L$ (with zero resistor current at $v_{OUT} = 0\ \mathrm{V}$), but leaves the numerical evaluation incomplete or makes a non-conceptual arithmetic slip. −2 (asserted as fact): a value of hundreds of $\mathrm{V/\mu s}$ (assuming M1 sinks current during a negative step), or assuming a nonzero resistor current at $v_{OUT} = 0\ \mathrm{V}$ (e.g., using $2.5\ \mathrm{V}/10\ \mathrm{k\Omega} = 250\ \mu\mathrm{A}$ from a supply rail and combining it with the $200\ \mu\mathrm{A}$ sink).
