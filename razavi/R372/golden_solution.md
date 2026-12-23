# Golden Solution - R372

## Reference answer

$$\overline{V_{n,in}^2}(\omega) = 4kT\left(\frac{\gamma}{g_{m1}} + \frac{1}{g_{m1}^2R_D}\right) + \left(\frac{\omega C_X}{g_{m1}}\right)^2 4kT\left(\frac{\gamma}{g_{m2}} + \frac{1}{g_{m2}^2R_D}\right)$$

(in $\mathrm{V^2/Hz}$, with $\omega = 2\pi f$).

- With noise currents $I_{n1}$ from X to ground, $I_{n2}$ from out to X, and $I_{nR}$ injected into out, KCL at X gives $-g_{m2}V_X + I_{n2} = g_{m1}v_{in} + I_{n1} + sC_XV_X$. Thus the total current through $M_2$ from out to X is $I_2 = -g_{m2}V_X + I_{n2} = \dfrac{g_{m2}(g_{m1}v_{in} + I_{n1}) + sC_XI_{n2}}{g_{m2} + sC_X}$, and KCL at the output gives $v_{out} = -R_DI_2 + R_DI_{nR}$.
- Signal gain: $A_v(s) = -g_{m1}R_D\dfrac{g_{m2}}{g_{m2} + sC_X}$ ($C_X$ shunts part of $M_1$'s signal current at high frequency).
- Referred to the input ($v_{n,in} = v_{n,out}/A_v(s)$): $v_{n,in} = \dfrac{I_{n1}}{g_{m1}} + \dfrac{sC_X}{g_{m1}g_{m2}}I_{n2} - \dfrac{g_{m2} + sC_X}{g_{m1}g_{m2}}I_{nR}$, giving the PSD above with $s = j\omega$ and uncorrelated sources.
- At low frequency ($\omega \ll g_{m2}/C_X$) this reduces to the common-source result and $M_2$ contributes nothing; at high frequency both $M_2$'s noise and the excess input-referred noise of $R_D$ grow as $\omega^2$.

## Grading notes

+2: expression equivalent to the reference ($M_1$ term $4kT\gamma/g_{m1}$ unchanged, $M_2$ term $4kT\gamma\omega^2C_X^2/(g_{m1}^2g_{m2})$, and $R_D$ term $\dfrac{4kT}{g_{m1}^2R_D}\left(1 + \dfrac{\omega^2C_X^2}{g_{m2}^2}\right)$); accept equivalent forms using $\omega = 2\pi f$ or the square-root voltage noise density $\sqrt{\overline{V_{n,in}^2}}$ in $\mathrm{V/\sqrt{Hz}}$.

+1: $M_1$ term right and $M_2$ term right, but the frequency-dependent $1 + \omega^2C_X^2/g_{m2}^2$ increase of the $R_D$ term missed (leaving $4kT/(g_{m1}^2R_D)$ flat); or $M_1$ and $R_D$ terms right with a minor algebraic slip in the $M_2$ term.

0: correct low-frequency common-source expression (or $M_1$ and $M_2$ terms right with $R_D$ omitted entirely), or a correct qualitative statement that $M_2$'s noise appears at high frequency paired with an incomplete or algebraically flawed frequency-dependent expression, without any conceptual error listed under -2.

-2 (asserted as fact): $M_2$'s noise claimed negligible at all frequencies; $C_X$ claimed to reduce the input-referred noise; or the entire output noise divided by the low-frequency gain $g_{m1}R_D$ (making $M_1$'s referred noise roll off and $M_2$'s saturate at high frequency) while presented as exact.
