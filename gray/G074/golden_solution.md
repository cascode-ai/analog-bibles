# Golden Solution - G074

## Reference answer

The design uses $R_C=2.50\,\mathrm{M\Omega}$ and $R_{\text{TAIL}}\approx1.241\,\mathrm{M\Omega}$. The positive rail has a lower limit of $V_{CC}=13.0\,\mathrm V$, and the specified bias requires $V_{EE}\approx13.67\,\mathrm V$ for the negative rail $-V_{EE}$.

### Bias and collector resistance

The two matched NPN transistors share an emitter node and have one $R_C$ each to $+V_{CC}$. With $r_b$, $r_\mu$, and $r_o$ neglected, differential symmetry gives $R_{id}=2r_\pi$ and $A_{dm}=v_{od}/v_{id}=-g_mR_C$ for the collector-to-collector output shown.

$$
r_\pi=\frac{R_{id}}{2}=1.00\,\mathrm{M\Omega},\qquad
g_m=\frac{\beta_0}{r_\pi}=0.200\,\mathrm{mS},\qquad
I_C=g_mV_T=5.20\,\mathrm{\mu A},\qquad
R_C=\frac{500}{g_m}=2.50\,\mathrm{M\Omega}.
$$

### Tail resistance

Use the differential-output gain $A_{dm}$ and the common-mode gain $A_{cm}$ measured at either collector relative to ground. The two equal incremental emitter currents share $R_{\text{TAIL}}$, giving an effective emitter resistance of $2R_{\text{TAIL}}$ per side under common-mode drive. With $i_e=(1+1/\beta_0)g_mv_\pi$, where $v_\pi$ is the incremental base–emitter voltage,

$$
A_{cm}=\frac{-g_mR_C}{1+2g_m(1+1/\beta_0)R_{\text{TAIL}}},\qquad
R_{\text{TAIL}}
=\frac{\mathrm{CMRR}-1}{2g_m(1+1/\beta_0)}
=\frac{499}{2(0.200\,\mathrm{mS})(201/200)}
\approx1.241\,\mathrm{M\Omega}.
$$

### Supply voltages

At zero signal, $V_B=0$ and $V_C=V_{CC}-I_CR_C$. The collector–base zero-bias boundary is $V_C=V_B$, giving
$$
V_{CC,\min}=I_CR_C=(5.20\,\mathrm{\mu A})(2.50\,\mathrm{M\Omega})=13.0\,\mathrm V.
$$
For strict collector–base reverse bias, take $V_{CC}>13.0\,\mathrm V$.

The common emitter is at $-V_{BE(\mathrm{on})}$, and $R_{\text{TAIL}}$ alone carries both dc emitter currents. Thus
$$
V_{EE}=V_{BE(\mathrm{on})}+2I_C(1+1/\beta_F)R_{\text{TAIL}}
\approx 0.70\,\mathrm V+(10.452\,\mathrm{\mu A})(1.241\,\mathrm{M\Omega})
\approx 13.67\,\mathrm V.
$$
This rail magnitude sets the required bias current for the chosen resistors.

## Grading notes

- +2 points if the answer uses correct relations and obtains $I_C\approx5.2\,\mathrm{\mu A}$, $R_C\approx2.5\,\mathrm{M\Omega}$, $R_{\text{TAIL}}\approx1.24$–$1.25\,\mathrm{M\Omega}$, $V_{CC,\min}\approx13\,\mathrm V$, and $V_{EE,\min}\approx13.5$–$13.8\,\mathrm V$. Accept the high-$\beta$ approximation for the tail resistance. Also accept $V_{CC,\min}\approx12.5$–$12.7\,\mathrm V$ if the answer explicitly states and justifies an alternative bias criterion, such as a saturation-voltage approximation using a minimum $V_{CE}$ of $0.2$–$0.3\,\mathrm V$.
- +1 point for a slip in one quantity, or for omitting the $V_{BE}$ term in $V_{EE}$.
- 0 points if the resistances are correct and the supply voltages are wrong or missing.
- −2 points for asserting $R_{id}=r_\pi$ (giving $I_C=2.6\,\mathrm{\mu A}$), using $g_mR_C/2$ as the differential-output gain magnitude, using $\mathrm{CMRR}=g_mR_{\text{TAIL}}$, or giving supply voltages off by a factor of two from such errors.
