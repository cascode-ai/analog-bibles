# Golden solution - R231

## Reference answer

Using the stipulated saturation model, $V_P=0.1368\ \mathrm{V}$, $V_{D3}=V_{D4}=1.839\ \mathrm{V}$, and the PMOS reference diode drain is at $1.478\ \mathrm{V}$.

The mirror gives $I_T=5I_{REF}=500\ \mu\mathrm A$ and $I_{D5}=I_{D6}=2I_{REF}=200\ \mu\mathrm A$, so each diode load carries $I_T/2-2I_{REF}=50\ \mu\mathrm A$. Find $V_P$ from $V_{in,CM}-V_P=V_{TH1}(V_P)+\sqrt{I_T/\beta_n}$ with the NMOS body-effect threshold. For each PMOS diode use $V_D=V_{DD}-|V_{THP}|-\sqrt{2I_D/\beta_p}$.

The tail requires $V_P\ge0.2732\ \mathrm{V}$ to saturate. Solving with a triode tail instead gives $V_P=0.1655\ \mathrm{V}$, $V_{D3}=V_{D4}=2.030\ \mathrm{V}$ and the same $1.478\ \mathrm{V}$ reference drain voltage.

## Grading notes

- +2: Correct 500/200/50 μA split, $V_P=0.130$–$0.145\ \mathrm{V}$ with the correct body-effect law, load drains $1.82$–$1.86\ \mathrm{V}$ and reference drain $1.46$–$1.50\ \mathrm{V}$ when reported. A consistent triode-tail solution near $0.165\ \mathrm{V}$ and $2.03\ \mathrm{V}$ also receives full credit.
- +1: Body effect omitted or its formula incorrect, with the other results correct, or one requested voltage is missing. An incorrect body-effect law caps the score at +1 even if $V_P$ is in range.
- 0: Current split correct, with a voltage slip outside tolerance.
- -2 (asserted as fact): Assigns $250\ \mu\mathrm A$ or $0.4I_T$ to the diode loads, uses $I_T=I_{REF}$ or $2I_{REF}$, or reverses the sign of $V_{GS}$ in obtaining $V_P$.
