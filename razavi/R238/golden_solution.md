# Golden Solution - R238

## Reference answer

**Textbook erratum note:** Because $(W/L)_1=(W/L)_2=20/0.5$ and $(W/L)_0=(W/L)_3=60/0.5$ form matched cascode branches fed by $I_{REF}=100\ \mu\mathrm{A}$, the nominal output current at $V_{D3}=V_X$ is $I_{out,\mathrm{nom}}=I_{REF}=100\ \mu\mathrm{A}$ rather than $300\ \mu\mathrm{A}$ (the $3\times$ aspect ratio belongs to the cascode devices $M_0,M_3$, which do not scale the mirror ratio; "from $300\ \mu\mathrm{A}$" in the textbook prompt is a known print erratum).

Assuming all four NMOS transistors remain saturated with grounded bulks, raising $V_{D3}$ by $1\ \mathrm{V}$ above $V_X$ increases $I_{out}$ above $100\ \mu\mathrm{A}$ by about $45\text{–}47\ \mathrm{nA}$ with body effect (about $55\ \mathrm{nA}$ if $g_{mb3}$ is omitted):

$$
\Delta I_{out}\approx\frac{1\ \mathrm{V}}{R_{out}},\qquad
R_{out}=r_{O2}+r_{O3}+(g_{m3}+g_{mb3})r_{O2}r_{O3}.
$$

From Table 2.1 ($\mu_nC_{ox}\approx134\ \mu\mathrm{A/V^2}$), $g_{m3}\approx1.79\ \mathrm{mS}$ and $r_{O2}\approx r_{O3}\approx100\ \mathrm{k}\Omega$, giving $R_{out}\approx21\text{–}22\ \mathrm{M}\Omega$ with body effect ($g_{mb3}/g_{m3}\approx0.17\text{–}0.22$ over the allowed saturation range $V_B\approx0.19\text{–}0.78\ \mathrm{V}$). Solving the large-signal square-law equations with $(1+\lambda V_{DS})$ gives about $38\text{–}40\ \mathrm{nA}$.

## Grading notes

- +2: Identifies that the matched mirror gives nominal $I_{out}=I_{REF}=100\ \mu\mathrm{A}$ (noting the textbook "$300\ \mu\mathrm{A}$" erratum) and finds $\Delta I_{out}$ of order $0.035\text{–}0.06\ \mu\mathrm{A}$ ($\approx0.035\text{–}0.06\%$), either from $\Delta V/R_{out}$ with $R_{out}\approx(g_{m3}+g_{mb3})r_{O3}r_{O2}$ ($g_m\approx1.8\ \mathrm{mS}$, $r_O\approx100\ \mathrm{k}\Omega$; with or without $g_{mb}$) or from an exact large-signal square-law solution including $(1+\lambda V_{DS})$ ($\approx0.038\text{–}0.040\ \mu\mathrm{A}$).
- +1: Correct cascode output-resistance method with one parameter off by up to a factor of 2, or follows the literal "$300\ \mu\mathrm{A}$" wording (evaluating $g_m,r_O$ at $300\ \mu\mathrm{A}$ or reporting the $200\ \mu\mathrm{A}$ offset from $300\ \mu\mathrm{A}$) while performing an otherwise consistent cascode output-resistance analysis.
- 0: Correct idea with a larger numerical or modeling error.
- -2 (asserted as fact): Deviation computed as for a simple mirror ($I_{REF}\lambda\Delta V\approx10\ \mu\mathrm{A}$), a claim of exactly zero deviation, or a deviation of several percent.
