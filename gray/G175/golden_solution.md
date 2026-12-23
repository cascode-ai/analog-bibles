# Golden Solution - G175

## Reference answer

$|I_{C74}|\,I_{C75} = I_{REF}^2\,\dfrac{I_{S74}}{I_{S38}}\,\dfrac{I_{S75}}{I_{S37}} = (7.4\ \mu\mathrm{A})^2\times32\times10 = 17{,}523.2\ \mu\mathrm{A}^2 \approx 1.75\times10^{-8}\ \mathrm{A}^2$ ($17{,}500\ \mu\mathrm{A}^2$). With no load, $|I_{C74}| = I_{C75} \approx 132\ \mu\mathrm{A}$ ($132.4\ \mu\mathrm{A}$). This is a classical constant-product class-AB law: the inactive transistor's current keeps falling inversely as the load current grows, instead of being held at a fixed minimum.

- Ignoring all base currents (and assuming forward-active operation, negligible Early effect, and equal $V_T$), the same current $I = |I_{E43}| = |I_{C43}| = |I_{E46}| = |I_{C46}|$ flows through $R_{43}$, $Q_{43}$, $R_{46}$, and $Q_{46}$.
- Pbase is the common base of $Q_{74}$ and $Q_{43}$, so $V_{EB74} = I R_{43} + V_{EB43}$, giving $IR_{43} = V_T\ln\dfrac{|I_{C74}|\,I_{S43}}{I_{S74}\,I}$.
- Base of $Q_{40}$: $V_{B40} = V_{BE75} + V_{EB46} + IR_{46}$ (Nbase is the common base of $Q_{75}$ and $Q_{46}$). Base of $Q_{39}$: $V_{B39} = V_{BE37} + V_{EB38}$. High loop gain forces $V_{B40} = V_{B39}$:
  $IR_{46} = V_T\ln\dfrac{I_{REF}^2}{I_{S37}I_{S38}} - V_T\ln\dfrac{I_{C75}\,I}{I_{S75}I_{S46}} = V_T\ln\dfrac{I_{REF}^2\,I_{S75}I_{S46}}{I_{S37}I_{S38}\,I_{C75}\,I}$.
- Since $R_{43} = R_{46}$ carry the same $I$, the two logarithms are equal: $\dfrac{|I_{C74}|\,I_{S43}}{I_{S74}\,I} = \dfrac{I_{REF}^2\,I_{S75}I_{S46}}{I_{S37}I_{S38}\,I_{C75}\,I}$. Both $I$ and $I_{S46} = I_{S43}$ cancel, leaving
  $|I_{C74}|\,I_{C75} = I_{REF}^2\,\dfrac{I_{S74}}{I_{S38}}\,\dfrac{I_{S75}}{I_{S37}} = 54.76\ \mu\mathrm{A}^2\times320 = 17{,}523.2\ \mu\mathrm{A}^2 \approx 1.75\times10^{-8}\ \mathrm{A}^2$ ($17{,}500\ \mu\mathrm{A}^2$).

## Grading notes

+2: product $\approx 1.75\times10^{-8}\ \mathrm{A}^2$ ($17{,}500\ \mu\mathrm{A}^2$, $\pm 5\%$), derived from the two KVL loops with $R_{43} = R_{46}$ carrying the same current so that the resistor drops cancel, $I$ and $I_{S43} = I_{S46}$ cancelling, and the same-type area ratios $32$ and $10$; noting the zero-load current $\approx 132\ \mu\mathrm{A}$ is a plus. +1: correct symbolic result $I_{REF}^2 I_{S74}I_{S75}/(I_{S37}I_{S38})$ (or $320\,I_{REF}^2$) with an arithmetic slip, or correct numerical value with an incomplete derivation. 0: correct loop equations set up but the $I$ / resistor-drop terms not eliminated (left as a function of $I$). -2 (asserted as fact): a minimum-selector result (e.g. "the smaller current is held at $180\ \mu\mathrm{A}$") for this circuit, the product taken as $I_{REF}^2$ without area ratios, or ratios inverted ($I_{REF}^2/320$).
