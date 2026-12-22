# Golden Solution - G066

## Reference answer

For $I_{C2}=1\ \mathrm{mA}$, the small-signal output resistance at the common collector is $65.0\ \mathrm{k\Omega}$ at $I_{\text{BIAS}}=1\ \mathrm{mA}$ and $86.7\ \mathrm{k\Omega}$ at $I_{\text{BIAS}}=0$.

### Dependence on $I_{\text{BIAS}}$

Use the forward-active hybrid-$\pi$ model, retaining both $r_o$ values and omitting $r_b$ and $r_\mu$. The base of $Q_1$ is at ac ground, the emitter of $Q_2$ is grounded, and the ideal bias current source is open for small signals. The emitter of $Q_1$ feeds both the bias current sink and the base of $Q_2$, so

$$
I_{C1}=\frac{\beta_F}{\beta_F+1}
\left(I_{\text{BIAS}}+\frac{I_{C2}}{\beta_F}\right).
$$

For each transistor, $g_m=I_C/V_T$, $r_\pi=\beta_0/g_m$, and $r_o=V_A/I_C$. Let $v_x$ be the common-collector test voltage and $v$ the voltage at the emitter of $Q_1$, which is also the base of $Q_2$. The node equation and the total current $i_x$ entering the two collectors give

$$
\begin{aligned}
\frac{v_x-v}{r_{o1}}&=\left(g_{m1}+\frac{1}{r_{\pi1}}+\frac{1}{r_{\pi2}}\right)v,\\
i_x&=\frac{v_x}{r_{o2}}+\left(g_{m2}+\frac{1}{r_{\pi1}}+\frac{1}{r_{\pi2}}\right)v.
\end{aligned}
$$

With $n=I_{C2}/I_{C1}=r_{\pi1}/r_{\pi2}=r_{o1}/r_{o2}$, eliminating $v$ gives $r_o^c=v_x/i_x$ as

$$
r_o^c=r_{o2}\,\Big\|\,r_{o2}\frac{n(n+\beta_0+1+\beta_0V_T/V_A)}{(\beta_0+1)n+1},
$$

where $\|$ denotes a parallel combination. The second term includes the response of $Q_2$ to the signal coupled through $r_{o1}$.

### At the two specified bias currents

Here $r_{o2}=130\ \mathrm V/(1\ \mathrm{mA})=130\ \mathrm{k\Omega}$ and $\beta_0 V_T/V_A=0.0400$. Substitution into the preceding expression gives

| $I_{\text{BIAS}}$ | $I_{C1}$ | $n$ | Effective resistance in parallel with $r_{o2}$ | $r_o^c$ |
|---|---:|---:|---:|---:|
| $1\ \mathrm{mA}$ | $1.00\ \mathrm{mA}$ | $1$ | $130\ \mathrm{k\Omega}$ | $65.0\ \mathrm{k\Omega}$ |
| $0$ | $4.98\ \mathrm{\mu A}$ | $201$ | $260\ \mathrm{k\Omega}$ | $86.7\ \mathrm{k\Omega}$ |

## Grading notes

- +2 for both numerical values within ±4% of $65\ \mathrm{k\Omega}$ and $87\ \mathrm{k\Omega}$, respectively, with a correct general expression or a correct description of the dependence on $I_{\text{BIAS}}$. At fixed $I_{C2}$, $r_o^c$ decreases from about $\tfrac23r_{o2}$ at zero bias current to approximately $r_{o1}\|r_{o2}$ at the equal-current point $I_{C1}=I_{C2}$. The resistance $r_{o1}$ falls as $I_{C1}$ increases.
- +1 if both numerical values are correct and the general dependence is only sketched, or if one value is correct and the other has a small slip.
- 0 if only one of the two numerical values is correct and the +1 criterion is unmet.
- −2 for asserting any of these results: $r_o^c=r_{o2}=130\ \mathrm{k\Omega}$ in both cases, which omits the coupling through $r_{o1}$, $r_o^c=r_{o1}\|r_{o2}\approx129\ \mathrm{k\Omega}$ at zero bias current using $r_{o1}\approx26\ \mathrm{M\Omega}$, or values computed with the base of $Q_1$ open.
