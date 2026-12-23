# Golden Solution - R677

## Reference answer

$$r_O = \left(\frac{\partial I_D}{\partial V_{DS}}\right)^{-1} = \frac{(1+\kappa V_{DS})^2}{\lambda I_{D0}},\qquad I_{D0} = \tfrac12\mu C_{ox}\frac{W}{L}(V_{GS}-V_{TH})^2 .$$
In terms of the actual drain current, $r_O = \dfrac{(1+\kappa V_{DS})[1+(\kappa+\lambda)V_{DS}]}{\lambda I_D} \approx \dfrac{(1+\kappa V_{DS})^2}{\lambda I_D}$ (for $\lambda V_{DS} \ll 1 + \kappa V_{DS}$). For $\kappa > 0$, $r_O$ grows with $V_{DS}$, roughly as $V_{DS}^2$ once $\kappa V_{DS} \gg 1$.
- Derivation: $\dfrac{d}{dV}\left[\dfrac{V}{1+\kappa V}\right] = \dfrac{1}{(1+\kappa V)^2}$, so $\partial I_D/\partial V_{DS} = \lambda I_{D0}/(1+\kappa V_{DS})^2$. Substituting the modified $\lambda$ into $1/(\lambda I_D)$ or $1/(\lambda I_{D0})$ would give only $(1+\kappa V_{DS})/(\lambda I_D)$ or $(1+\kappa V_{DS})/(\lambda I_{D0})$, because it misses the derivative of $\lambda/(1+\kappa V_{DS})$ with respect to $V_{DS}$.

Distortion:
- The current source's $I$–$V$ characteristic is no longer a straight line: its incremental resistance depends on the instantaneous voltage across it. Suppose a signal current flows through it, for example when it is the load of a CS stage or op amp, where the small-signal voltage gain magnitude is $|A_v| = g_m(r_{O1}\|r_{O2})$. For $\kappa > 0$, the voltage swing is larger on the half-cycle that raises $V_{DS}$ (larger $r_O$) than on the half-cycle that lowers it. The waveform is asymmetric (expanded when $V_{DS}$ rises, compressed when $V_{DS}$ falls) and contains harmonics, mainly second order. Equivalently, the gain varies with the output level.
- Quantitatively: inverting the $I$–$V$ law gives $V_{DS} = x/(\lambda - \kappa x)$ with $x = (I_D - I_{D0})/I_{D0}$, a nonlinear function. Around a bias point $V_{DS0}$, $v = r_O i + \kappa r_O^2 i^2/(1+\kappa V_{DS0}) + \dots$. For a small sinusoidal current that produces a first-order fundamental voltage amplitude $V_p = r_O I_p$ ($\kappa V_p \ll 1+\kappa V_{DS0}$, $\kappa > 0$), $HD_2 \approx \kappa V_p/[2(1+\kappa V_{DS0})]$; $\kappa = 0$ would give a linear source.

## Grading notes

- +2: $r_O = (1+\kappa V_{DS})^2/(\lambda I_{D0})$ or an equivalent exact form (the approximation $(1+\kappa V_{DS})^2/(\lambda I_D)$ is accepted), increasing with $V_{DS}$ (for $\kappa > 0$). Distortion explained as a nonlinear $I$–$V$ (a $V_{DS}$-dependent $r_O$) that produces an asymmetric voltage swing or a level-dependent gain, i.e., harmonics (mainly even order). A quantitative $HD_2$ is a plus.
- +1: $r_O = (1+\kappa V_{DS})/(\lambda I_D)$ or $(1+\kappa V_{DS})/(\lambda I_{D0})$ (derivative of the modified $\lambda$ neglected) with a correct distortion explanation; or the exact (or accepted approximate) $r_O$ with only a vague distortion statement.
- 0: only one of the two parts right.
- -2 (asserted as fact): $r_O$ decreasing with $V_{DS}$ for $\kappa > 0$, $r_O$ independent of $V_{DS}$, or the claim that the current source introduces no distortion.
