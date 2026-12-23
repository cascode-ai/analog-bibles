# Golden Solution - A112

## Reference answer

$v_{OUT}(\max) = 5\ \mathrm{V}$ and $v_{OUT}(\min) \approx 0.5\ \mathrm{V}$ ($0.505\ \mathrm{V}$ under the given triode equation).

- **Load line**: $i_D = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$, a straight line on the $i_D$–$v_{DS}$ plane from $(5\ \mathrm{V},\,0)$ to $(0,\,0.5\ \mathrm{mA})$. Each intersection with the M1 output characteristic for a given $v_{GS} = v_{IN}$ gives one point $(v_{IN}, v_{OUT})$ of the voltage-transfer curve.
- **Cutoff ($v_{IN} \le 0.7\ \mathrm{V}$)**: M1 is off, $i_D = 0$, and $v_{OUT} = V_{DD} = 5\ \mathrm{V}$. Unlike a diode-connected PMOS load, the resistor has no threshold drop, so the output reaches the full $5\ \mathrm{V}$.
- **Saturation ($\lambda$ neglected)**: with $K'W/L = 220\ \mu\mathrm{A/V^2}$, $v_{OUT} = 5\ \mathrm{V} - (10\ \mathrm{k\Omega})(110\ \mu\mathrm{A/V^2})(v_{IN} - 0.7\ \mathrm{V})^2 = 5\ \mathrm{V} - (1.1\ \mathrm{V^{-1}})(v_{IN} - 0.7\ \mathrm{V})^2$, giving $4.90\ \mathrm{V}$ at $v_{IN} = 1\ \mathrm{V}$, $4.30\ \mathrm{V}$ at $1.5\ \mathrm{V}$, and $3.14\ \mathrm{V}$ at $2\ \mathrm{V}$. M1 enters the triode region where $v_{OUT} = v_{IN} - 0.7\ \mathrm{V}$, at $v_{IN} \approx 2.43\ \mathrm{V}$ and $v_{OUT} \approx 1.73\ \mathrm{V}$. The transfer curve is steepest there, with slope $\approx -3.8\ \mathrm{V/V}$.
- **Triode ($v_{IN} > 2.43\ \mathrm{V}$)**: $(220\ \mu\mathrm{A/V^2})\left[(v_{IN} - 0.7\ \mathrm{V})v_{OUT} - v_{OUT}^2/2\right] = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$ gives $1.52\ \mathrm{V}$ at $v_{IN} = 2.5\ \mathrm{V}$, $1.01\ \mathrm{V}$ at $3\ \mathrm{V}$, $0.664\ \mathrm{V}$ at $4\ \mathrm{V}$, and $0.505\ \mathrm{V}$ at $5\ \mathrm{V}$. The curve flattens toward this minimum.
- **Effect of $\lambda = 0.04\ \mathrm{V^{-1}}$**: retaining $(1+\lambda v_{DS})$ in saturation moves the saturated points slightly downward ($2.92\ \mathrm{V}$ at $v_{IN} = 2\ \mathrm{V}$; saturation boundary shifts to $v_{IN} \approx 2.38\ \mathrm{V}$, $v_{OUT} \approx 1.68\ \mathrm{V}$). Because the given triode equation has no $\lambda$ factor, $v_{OUT}(\min)$ remains $0.505\ \mathrm{V} \approx 0.5\ \mathrm{V}$ (even if $(1+\lambda v_{DS})$ is also applied in triode, $v_{OUT}(\min) = 0.495\ \mathrm{V} \approx 0.50\ \mathrm{V}$).

![M1 output characteristics for vGS from 1.5 to 5 V with the 10 kΩ load line and its intersections](/q/A112/solution-loadline.svg)

![Voltage-transfer curve of M1 with a 10 kΩ load, from 5 V down to 0.505 V](/q/A112/solution-curves.svg)

## Grading notes

- +2: $v_{OUT}(\max) = 5\ \mathrm{V}$ and $v_{OUT}(\min) \in [0.45,\,0.55]\ \mathrm{V}$, obtained via the load line $i_D = (5\ \mathrm{V} - v_{OUT})/(10\ \mathrm{k\Omega})$ (from $(5\ \mathrm{V},\,0)$ to $(0,\,0.5\ \mathrm{mA})$) with a voltage-transfer curve of the right shape (flat at $5\ \mathrm{V}$ up to $v_{IN} = V_T = 0.7\ \mathrm{V}$, falling quadratically in saturation, and flattening in triode toward $\approx 0.5\ \mathrm{V}$). Breakpoint and intermediate values within $\pm 10\%$ are fine; both neglecting $\lambda$ and retaining $(1+\lambda v_{DS})$ (in saturation only or in both regions) earn full credit.
- +1: Both extremes are right, but the load-line construction or transfer curve is only roughly described (or lacks key breakpoints), or there is a minor computational slip in intermediate points.
- 0: Without committing any conceptual error listed under −2, only one extreme is right, or the load-line/region method is right but a computational slip gives an incorrect $v_{OUT}(\min)$ outside $0.45$–$0.55\ \mathrm{V}$.
- −2 (asserted as fact, overriding partial credit): $v_{OUT}(\max) = V_{DD} - V_T = 4.3\ \mathrm{V}$ (carrying over the diode-connected PMOS-load result), $v_{OUT}(\min) = 0\ \mathrm{V}$, or treating M1 as saturated at $v_{IN} = 5\ \mathrm{V}$ and obtaining a negative or zero output.
