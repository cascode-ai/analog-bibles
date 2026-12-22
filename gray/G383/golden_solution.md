# Golden Solution - G383

## Reference answer

$a_{dm} \approx -133$, $R_{od} \approx 267\ \mathrm{k\Omega}$, $a_{cm} \approx -1.96$ (or $\approx -1.98$ with $G_{mc} \approx 1/r_{o5h}$), $R_{oc} \approx 396\ \mathrm{k\Omega}$, $G_{md} = 0.5\ \mathrm{mA/V}$, $G_{mc} \approx 4.95\ \mu\mathrm{A/V}$ (or $\approx 5\ \mu\mathrm{A/V}$ with $G_{mc} \approx 1/r_{o5h}$).
- T-network: series resistors $R_{od}/2 \approx 133\ \mathrm{k\Omega}$ each; series sources $a_{dm}v_{id}/2$ with $a_{dm} \approx -133$; shunt resistor $R_{oc}/2 - R_{od}/4 \approx 198.0 - 66.7 \approx 131\ \mathrm{k\Omega}$; shunt source $a_{cm}v_{ic}$ with $a_{cm} \approx -1.96$ ($\approx -1.98$ under $G_{mc} \approx 1/r_{o5h}$).
- π-network: shunt resistor $R_{oc} \approx 396\ \mathrm{k\Omega}$ and shunt current source $G_{mc}v_{ic}$ ($G_{mc} \approx 4.95\ \mu\mathrm{A/V}$, or $\approx 5\ \mu\mathrm{A/V}$) at each output; bridging resistor $R_{od}\parallel(-2R_{oc}) \approx 266.7\parallel(-792.2) \approx 402\ \mathrm{k\Omega}$ in parallel with bridging current source $G_{md}v_{id}$ ($G_{md} = 0.5\ \mathrm{mA/V}$).

Derivation: $g_{m1} = 2I_{D1}/|V_{ov}| = 2(50\ \mu\mathrm{A})/0.1\ \mathrm{V} = 1\ \mathrm{mA/V}$, $r_{o1} = V_{An}/I_{D1} = 10\ \mathrm{V}/50\ \mu\mathrm{A} = 200\ \mathrm{k\Omega}$, $r_{o3} = |V_{Ap}|/|I_{D3}| = 20\ \mathrm{V}/50\ \mu\mathrm{A} = 400\ \mathrm{k\Omega}$, $r_{o5} = V_{An}/I_{D5} = 10\ \mathrm{V}/100\ \mu\mathrm{A} = 100\ \mathrm{k\Omega}$, and CM half-circuit tail resistance $r_{o5h} = 2r_{o5} = 200\ \mathrm{k\Omega}$.
- DM: $R_{od}/2 = r_{o1}\parallel r_{o3} = 400/3\ \mathrm{k\Omega} \approx 133\ \mathrm{k\Omega}$ ($R_{od} \approx 267\ \mathrm{k\Omega}$), $a_{dm} = -g_{m1}(r_{o1}\parallel r_{o3}) = -400/3 \approx -133$, $G_{md} = g_{m1}/2 = 0.5\ \mathrm{mA/V}$.
- CM: $R_{o(\mathrm{down})} = r_{o1}(1 + g_{m1}r_{o5h}) + r_{o5h} = 40.4\ \mathrm{M\Omega}$ ($\approx g_{m1}r_{o1}r_{o5h} = 40\ \mathrm{M\Omega}$), $R_{oc} = R_{o(\mathrm{down})}\parallel r_{o3} \approx 396\ \mathrm{k\Omega}$; $G_{mc} = g_{m1}/(1 + g_{m1}r_{o5h} + r_{o5h}/r_{o1}) \approx 4.95\ \mu\mathrm{A/V}$ ($\approx 1/r_{o5h} = 5\ \mu\mathrm{A/V}$); $a_{cm} = -G_{mc}R_{oc} \approx -1.96$ ($\approx -R_{oc}/r_{o5h} \approx -1.98$ with $G_{mc} \approx 1/r_{o5h}$).

## Grading notes

+2: $a_{dm} \approx -133$, $R_{od} \approx 267\ \mathrm{k\Omega}$, $a_{cm} \approx -1.95$ to $-2.0$, $R_{oc} \approx 390$–$400\ \mathrm{k\Omega}$, $G_{md} = 0.5\ \mathrm{mA/V}$, $G_{mc} \approx 4.95$–$5\ \mu\mathrm{A/V}$, and the derived network elements (T shunt $\approx 131\ \mathrm{k\Omega}$, π bridge $\approx 402\ \mathrm{k\Omega}$) within $\pm 5\%$. +1: all six model parameters right with one network element missing or slipped. 0: DM side right and CM side wrong, or vice versa. -2 (asserted as fact): $g_{m1}$ off by a factor of 2 (e.g. $0.5\ \mathrm{mA/V}$ from omitting the factor 2 in $g_m = 2I_D/|V_{ov}|$), $G_{md} = g_{m1}$, $a_{cm}$ computed without tail degeneration, or $R_{oc} = r_{o1}\parallel r_{o3}$.
