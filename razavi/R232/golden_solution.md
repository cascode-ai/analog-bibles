# Golden solution - R232

## Reference answer

Under the textbook all-saturated assumption (taking $M_1,M_2$ at $(W/L)_N$, $M_3$–$M_6$ and the PMOS reference at $(W/L)_P$, NMOS bulks grounded, and PMOS bulks at $V_{DD}$), $I_T\approx464.2\ \mu\mathrm A$, the diode-connected PMOS load currents are $I_{D3}=I_{D4}\approx33.9\ \mu\mathrm A$, and the diode-connected PMOS reference current is $I_B\approx210.7\ \mu\mathrm A$. At the calculated voltages, use
$$
I_T=5I_{REF}\frac{1+\lambda_n V_P}{1+\lambda_n V_X},\qquad
I_{D3}=I_T/2-I_{D5},\qquad
I_{D5}=I_B\frac{1+\lambda_p V_{SD5}}{1+\lambda_p V_{SD,\mathrm{ref}}}.
$$
From Table 2.1 (`UO`, `TOX`), $\beta_n=\mu_n C_{ox}(W/L)_N\approx2.68\ \mathrm{mA/V^2}$ and $\beta_p=\mu_p C_{ox}(W/L)_P\approx0.768\ \mathrm{mA/V^2}$. Solving the coupled node equations gives $V_X=0.9609\ \mathrm{V}$, $V_P=0.1762\ \mathrm{V}$, $I_B=210.7\ \mu\mathrm A$, and $I_{D5}=198.2\ \mu\mathrm A$.

Region check shows the tail's computed $V_{DS}=V_P$ is below its $0.2609\ \mathrm{V}$ overdrive, so the tail actually operates in triode. Using a self-consistent triode square law with the same linear modulation factor for the tail gives $I_T\approx429\ \mu\mathrm A$, $I_{D3}=I_{D4}\approx18.7\ \mu\mathrm A$, and the same $I_B\approx210.7\ \mu\mathrm A$.

## Grading notes

- +2: Corrects the mirrors with the $1+\lambda V_{DS}^{*}$ ratios and obtains $I_T=455$–$470\ \mu\mathrm A$ and $I_{D3}=I_{D4}=28$–$40\ \mu\mathrm A$ (with $I_B\approx211\ \mu\mathrm A$ when the third diode-connected PMOS reference current is also reported). A consistent triode-tail calculation, about $0.43\ \mathrm{mA}$ and $19\ \mu\mathrm A$, also earns full credit.
- +1: Correct tail current and correct direction and approximate size of the load change with a slip outside tolerance, or omits the $M_5$/$M_6$ correction as a stated simplification. A device-law slip with both currents still inside the full-credit ranges also earns +1.
- 0: Correct tail current, with the load current left at $50\ \mu\mathrm A$ or omitted.
- -2 (asserted as fact): Reports $I_T>500\ \mu\mathrm A$, uses a divisor or $1-\lambda V_{DS}^{*}$ in place of the channel-length modulation factor with a large error, or claims the load current increases.
