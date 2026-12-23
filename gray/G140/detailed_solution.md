# Detailed solution - G140

At $V_o=0$ V (zero load current in $R_L$), the diodes $Q_5$, $Q_6$ bias the npn emitter follower $Q_2$ and the composite pnp $Q_3$–$Q_4$ slightly on. Assuming all transistors operate in the forward-active region (verified in Step 4), three relations fix the currents: KVL around the loop from the base of $Q_2$ to the base of $Q_3$, KCL at the output node, and KCL at the base of $Q_2$ (where $Q_7$'s collector current splits between the base of $Q_2$ and the diodes). Use $|I_C|=I_S\exp(|V_{BE}|/V_T)$ with $I_{Sn}=10^{-14}$ A, $I_{Sp}=10^{-15}$ A, $V_T=26$ mV, $\beta_{Fn}=150$, and $\beta_{Fp}=30$.

### Step 1 — Loop equation

The two diode-connected npn devices $Q_5$, $Q_6$ span the base of $Q_2$ to the base of $Q_3$ with branch current $I_D$ (their collector currents are $I_{C5}=I_{C6}=\alpha_{Fn}I_D=\frac{150}{151}I_D\approx I_D$, an approximation within $0.66\%$). The junctions $V_{BE2}$ (base of $Q_2$ to output) and $|V_{BE3}|$ (output down to base of $Q_3$) span the same two nodes:

$$
V_{BE6}+V_{BE5}=V_{BE2}+|V_{BE3}|\ \Rightarrow\ \left(\frac{I_D}{I_{Sn}}\right)^2=\frac{I_{C2}}{I_{Sn}}\cdot\frac{|I_{C3}|}{I_{Sp}}
\ \Rightarrow\ I_{C2}|I_{C3}|=I_D^2\frac{I_{Sp}}{I_{Sn}}=\frac{I_D^2}{10}.
$$

### Step 2 — Composite pnp and output KCL

In the composite pnp ($Q_3$–$Q_4$), the collector current of $Q_3$ is the base current of $Q_4$, so $I_{C4}=\beta_{Fn}|I_{C3}|=150|I_{C3}|$. With no load current at $V_o=0$ V, the emitter current of $Q_2$ equals the current entering the composite at the output, $|I_{E3}|+I_{C4}$:

$$
I_{C2}\frac{151}{150}=|I_{C3}|\left(\frac{31}{30}+150\right)\ \Rightarrow\ |I_{C3}|=\frac{I_{C2}}{150.03}\approx\frac{I_{C2}}{150},
$$

and hence $I_{C4}=150|I_{C3}|\approx I_{C2}$. Because $Q_3$'s emitter-base junction sets the composite's terminal voltage ($V_{EB,\text{comp}}=|V_{BE3}|$) while carrying only $\approx 1/\beta_{Fn}$ of the composite's current ($I_{C,\text{comp}}\approx I_{C4}=\beta_{Fn}|I_{C3}|=\beta_{Fn}I_{Sp}\exp(|V_{BE3}|/V_T)$), the $Q_3$–$Q_4$ pair behaves like a single pnp with current gain about $\beta_{Fp}\beta_{Fn}$ and an effective saturation current $I_{S,\text{comp}}\approx\beta_{Fn}I_{Sp}=1.5\times 10^{-13}\ \mathrm{A}=15\,I_{Sn}$ (not $I_{Sp}$).

### Step 3 — Solve with the base current of $Q_2$

Substituting $|I_{C3}|=I_{C2}/150$ into the loop equation:

$$
\frac{I_{C2}^2}{150}=\frac{I_D^2}{10}\ \Rightarrow\ I_{C2}=\sqrt{15}\,I_D=3.873\,I_D .
$$

$Q_7$'s 0.15 mA collector current supplies the base of $Q_2$ and the diodes, $I_D=0.15\ \mathrm{mA}-I_{C2}/150$. Keeping unrounded intermediate values:

$$
I_D=\frac{0.15\ \mathrm{mA}}{1+\sqrt{15}/150}=0.1462\ \mathrm{mA},\qquad I_{C2}=\sqrt{15}\,I_D=0.5663\ \mathrm{mA}\approx 0.566\ \mathrm{mA},
$$
$$
|I_{C3}|=\frac{0.5663\ \mathrm{mA}}{150}=3.78\ \mu\mathrm A,\qquad I_{C4}=150|I_{C3}|=0.566\ \mathrm{mA}.
$$

KVL check: $V_{BE2}=V_T\ln(I_{C2}/I_{Sn})=0.6438$ V and $|V_{BE3}|=V_T\ln(|I_{C3}|/I_{Sp})=0.5733$ V, whose sum $1.2171$ V matches $2V_D=1.2171$ V ($V_D=V_T\ln(I_D/I_{Sn})=0.60855$ V).

*(Exact check: retaining $I_{C5}=I_{C6}=\frac{150}{151}I_D$ and the exact output-KCL ratio $150.03$ shifts $I_{C2}$ and $I_{C4}$ by only $0.6\%$, giving $I_D=0.1462$ mA, $I_{C5}=I_{C6}=0.1453$ mA, $I_{C2}=I_{C4}=0.563$ mA, and $|I_{C3}|=3.75\ \mu$A.)*

### Step 4 — $Q_1$, active-region check, and summary

Since $Q_3$ is a pnp, its base current $|I_{B3}|=|I_{C3}|/\beta_{Fp}=3.776\ \mu\mathrm{A}/30=0.126\ \mu$A flows out of its base into the collector of $Q_1$, adding to $I_D$:

$$
I_{C1}=I_D+|I_{B3}|=0.1462\ \mathrm{mA}+0.126\ \mu\mathrm A\approx 0.146\ \mathrm{mA}.
$$

**Active-region check:** at $V_o=0$ V with $\pm V_{CC}=\pm 15$ V, $V_{B2}=V_{BE2}\approx +0.644$ V, $V_{B3}=V_{C1}=-|V_{BE3}|\approx -0.573$ V, and $V_{C3}=V_{B4}=-15\ \mathrm{V}+V_{BE4}\approx -14.36$ V ($V_{BE4}\approx 0.644$ V). Thus $V_{CE2}=15.0$ V, $V_{CE4}=15.0$ V, $V_{EC3}\approx 14.36$ V, $V_{CE1}\approx 14.43$ V, and $V_{EC7}\approx 14.36$ V—all far above $V_{CE(\text{sat})}=0.2$ V, while diode-connected $Q_5$, $Q_6$ have $V_{BC}=0$ (forward-active edge).

| Device | Quiescent current |
|---|---|
| $Q_7$ | 0.15 mA |
| $Q_5$, $Q_6$ | 0.146 mA ($I_D$) |
| $Q_2$ | 0.566 mA |
| $Q_3$ | 3.78 µA |
| $Q_4$ | 0.566 mA |
| $Q_1$ | 0.146 mA |

The output devices idle at about 3.9 times the diode current: the smaller $I_S$ of the pnp $Q_3$ is more than offset by the current gain $\beta_{Fn}$ of $Q_4$ ($I_{S,\text{comp}}\approx 15\,I_{Sn}$), so the composite needs only a small $|V_{BE3}|$.
