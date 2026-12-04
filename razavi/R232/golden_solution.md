# Golden solution - R232

## Reference answer

Under the stipulated all-saturated model, $I_T\approx464.2\ \mu\mathrm A$ and $I_{D3}=I_{D4}\approx33.9\ \mu\mathrm A$. At the calculated voltages, use
$$
I_T=5I_{REF}\frac{1+\lambda_n V_P}{1+\lambda_n V_X},\qquad
I_{D3}=I_T/2-I_{D5},\qquad
I_{D5}=I_B\frac{1+\lambda_p V_{SD5}}{1+\lambda_p V_{SD,\mathrm{ref}}}.
$$
Here $I_B$ is the PMOS reference current. Solving the node equations gives $V_X=0.9609\ \mathrm{V}$, $V_P=0.1762\ \mathrm{V}$, $I_B=210.7\ \mu\mathrm A$, and $I_{D5}=198.2\ \mu\mathrm A$.

The tail's computed $V_{DS}$ is below its $0.2609\ \mathrm{V}$ overdrive. Using a triode square law with the same linear modulation factor for the tail gives approximately $429\ \mu\mathrm A$ and $18.7\ \mu\mathrm A$.

## Grading notes

- +2: Corrects the mirrors with the $1+\lambda V_{DS}^{*}$ ratios and obtains $I_T=455$–$470\ \mu\mathrm A$ and $I_{D3}=I_{D4}=28$–$40\ \mu\mathrm A$. A consistent triode-tail calculation, about $0.43\ \mathrm{mA}$ and $19\ \mu\mathrm A$, also earns full credit.
- +1: Correct tail current and correct direction and approximate size of the load change with a slip outside tolerance, or omits the $M_5$/$M_6$ correction as a stated simplification. A device-law slip with both currents still inside the full-credit ranges also earns +1.
- 0: Correct tail current, with the load current left at $50\ \mu\mathrm A$ or omitted.
- -2 (asserted as fact): Reports $I_T>500\ \mu\mathrm A$, uses a divisor or $1-\lambda V_{DS}^{*}$ in place of the channel-length modulation factor with a large error, or claims the load current increases.
