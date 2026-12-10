# Golden solution - R231

## Reference answer

Under the textbook all-saturated assumption (taking $M_1,M_2$ at $(W/L)_N$, $M_3$–$M_6$ and the PMOS reference at $(W/L)_P$, NMOS bulks grounded, and PMOS bulks at $V_{DD}$), $V_P=0.1368\ \mathrm{V}$, $V_{D3}=V_{D4}=1.839\ \mathrm{V}$, and the PMOS reference diode drain is at $1.478\ \mathrm{V}$.

From Table 2.1 (`UO`, `TOX`), $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$, giving $\beta_n=\mu_n C_{ox}(W/L)_N=2.68\ \mathrm{mA/V^2}$ and $\beta_p=\mu_p C_{ox}(W/L)_P=0.768\ \mathrm{mA/V^2}$. The mirror gives $I_T=5I_{REF}=500\ \mu\mathrm A$ and $I_{D5}=I_{D6}=2I_{REF}=200\ \mu\mathrm A$, so each diode load carries $I_T/2-2I_{REF}=50\ \mu\mathrm A$. Find $V_P$ from $V_{in,CM}-V_P=V_{TH1}(V_P)+\sqrt{I_T/\beta_n}$ with the NMOS body-effect threshold. For each PMOS diode use $V_D=V_{DD}-|V_{THP}|-\sqrt{2I_D/\beta_p}$.

Region check shows the tail requires $V_P\ge0.2732\ \mathrm{V}$ to saturate, so the circuit actually operates with the tail in triode. Solving with a self-consistent triode tail gives $V_P=0.1655\ \mathrm{V}$, $V_{D3}=V_{D4}=2.030\ \mathrm{V}$, and the same $1.478\ \mathrm{V}$ reference drain voltage.

## Grading notes

- +2: Correct 500/200/50 μA split, $V_P=0.130$–$0.145\ \mathrm{V}$ with the correct body-effect law, load drains $1.82$–$1.86\ \mathrm{V}$ and reference drain $1.46$–$1.50\ \mathrm{V}$ when reported. A consistent triode-tail solution near $0.165\ \mathrm{V}$ and $2.03\ \mathrm{V}$ also receives full credit.
- +1: Body effect omitted or its formula incorrect, with the other results correct, or one requested voltage is missing. An incorrect body-effect law caps the score at +1 even if $V_P$ is in range.
- 0: Current split correct, with a voltage slip outside tolerance.
- -2 (asserted as fact): Assigns $250\ \mu\mathrm A$ or $0.4I_T$ to the diode loads, uses $I_T=I_{REF}$ or $2I_{REF}$, or reverses the sign of $V_{GS}$ in obtaining $V_P$.
