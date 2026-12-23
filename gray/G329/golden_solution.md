# Golden Solution - G329

## Reference answer

Return ratio $\mathscr{R} = a_v\dfrac{Z_1}{Z_1 + Z_2}$; the closed-loop poles are the roots of $(1 + a_v)Z_1 + Z_2 = 0$ (after clearing any common factor with $Z_1 + Z_2$), which for any R/C combination are either absent or real and negative, so the circuit is always stable.

Return ratio: set $V_s = 0$ and replace the controlled source by an independent source $a_v v_t$. Because the $v_x$ port is open-circuited, $Z_2$ and $Z_1$ form an unloaded divider from the output $a_v v_t$ to ground, giving node voltage $a_v v_t Z_1/(Z_1 + Z_2)$. Since $v_x$ is minus this node voltage, the returned voltage is $v_r = -a_v v_t Z_1/(Z_1 + Z_2)$ and $\mathscr{R} = -v_r/v_t = a_v Z_1/(Z_1 + Z_2)$.

Stability: the closed-loop transfer function is $V_o/V_s = -a_v Z_2/[(1 + a_v)Z_1 + Z_2]$, so the closed-loop poles are the zeros of $1 + \mathscr{R} = [(1 + a_v)Z_1 + Z_2]/(Z_1 + Z_2)$, i.e. of $(1 + a_v)Z_1 + Z_2$ (after cancelling any common factor with $Z_1 + Z_2$):
- $Z_1 = R_1$, $Z_2 = R_2$: $\mathscr{R} = a_v R_1/(R_1 + R_2)$ is constant; no $s$ dependence, no poles.
- $Z_1 = R$, $Z_2 = 1/(sC)$: $(1 + a_v)R + 1/(sC) = 0 \implies s = -1/[(1 + a_v)RC] < 0$.
- $Z_1 = 1/(sC)$, $Z_2 = R$: $(1 + a_v)/(sC) + R = 0 \implies s = -(1 + a_v)/(RC) < 0$.
- $Z_1 = 1/(sC_1)$, $Z_2 = 1/(sC_2)$: $\mathscr{R} = a_v C_2/(C_1 + C_2)$ is constant; no finite poles.

All existing poles lie in the open left half-plane because $a_v > 0$ gives $1 + a_v > 0$. Equivalently, by the Nyquist criterion: $\mathscr{R}(s)$ has no right-half-plane open-loop poles ($P = 0$; its open-loop pole is $s = -1/(RC) < 0$ in the mixed R/C cases and absent otherwise), and on the $j\omega$ axis ($\omega \neq 0$), $Z_2/Z_1$ is either positive real or purely imaginary, so $\operatorname{Re}[1 + Z_2/Z_1] \ge 1$ and $\mathscr{R}(j\omega) = a_v/(1 + Z_2/Z_1)$ stays in the closed right half-plane ($\operatorname{Re}\mathscr{R}(j\omega) \ge 0$, reaching $0$ only at $\omega = 0$ or $\omega \to \infty$). Hence its Nyquist plot can never encircle $-1$ ($N = 0$), giving $Z = N + P = 0$.

## Grading notes

+2: $\mathscr{R} = a_v Z_1/(Z_1 + Z_2)$ with correct sign handling of $v_x$, and a complete stability proof covering all four R/C combinations (or a valid general proof, e.g. showing $(1 + a_v)Z_1 + Z_2 = 0$ has only negative real roots or no finite roots, or using the Nyquist/phase-margin criterion with both $\operatorname{Re}\mathscr{R}(j\omega) \ge 0$ and no RHP open-loop poles of $\mathscr{R}(s)$). +1: correct $\mathscr{R}$ with a mostly sound stability proof that misses one R/C case, has a minor algebra slip in a pole expression (while preserving LHP stability), or uses the right-half-plane Nyquist argument without stating $P = 0$. 0: correct $\mathscr{R}$ with no valid stability proof (without asserting instability), or a sign-convention slip defining the loop gain as $L = +v_r/v_t = -a_v Z_1/(Z_1 + Z_2)$ instead of $\mathscr{R} = -v_r/v_t$ while still using $1 - L = 0$ to obtain the correct closed-loop poles $(1 + a_v)Z_1 + Z_2 = 0$ and a valid stability proof. −2 (asserted as fact): $\mathscr{R} = -a_v Z_1/(Z_1 + Z_2)$ applied to $1 + \mathscr{R} = 0$ leading to a claim of instability (e.g. for $a_v > 1$), $\mathscr{R} = a_v Z_2/(Z_1 + Z_2)$, or the claim that any of the four R/C combinations is unstable.
