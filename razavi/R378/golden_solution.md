# Golden Solution - R378

## Reference answer

With $D \equiv 1 + Z_S\left(g_m + g_{mb} + \dfrac{1}{r_O}\right) + sC_{GS}\left[Z_1 + Z_S + Z_1Z_S\left(g_{mb} + \dfrac{1}{r_O}\right)\right]$:
$$I_{n,out1} = \frac{I_n\,[1 + sC_{GS}(Z_1 + Z_S)]}{D},\qquad I_{n,out2} = \frac{V_n\left[g_m - sC_{GS}Z_S\left(g_{mb} + \dfrac{1}{r_O}\right)\right]}{D}$$
Equivalence requires $V_n = I_n\dfrac{1 + sC_{GS}(Z_1 + Z_S)}{g_m - sC_{GS}Z_S(g_{mb} + 1/r_O)}$, which depends on $Z_1$, $Z_S$ and frequency. So the lemma does not hold in general: a gate-referred voltage $I_n/g_m$ alone is not an equivalent of the drain noise current once $C_{GS}$ conducts. It is recovered approximately only when $|sC_{GS}(Z_1 + Z_S)| \ll 1$ and $|sC_{GS}Z_S(g_{mb} + 1/r_O)| \ll g_m$ (low frequencies or small gate and source impedances); for $Z_1 = Z_S = 0$ (or $s = 0$) it holds exactly.

- [Fig. 1]: gate node $V_G = V_S\dfrac{sC_{GS}Z_1}{1 + sC_{GS}Z_1}$; channel current $g_m(V_G - V_S) - g_{mb}V_S - V_S/r_O + I_n$; KCL at the source (channel current + $C_{GS}$ current = $V_S/Z_S$). The drain-short current equals the channel current.
- [Fig. 2]: $(V_n - V_G)/Z_1 = (V_G - V_S)sC_{GS}$, channel current $g_m(V_G - V_S) - g_{mb}V_S - V_S/r_O$, same KCL at the source.
- Physically, $V_n$ in series with the gate directly drives current through $Z_1$ and $C_{GS}$ into the source node, whereas in [Fig. 1] the gate network is excited only indirectly through $V_S$; an exact gate-referred model needs an additional, correlated noise current $I_g = sC_{GS}I_n/g_m$ at the gate.

## Grading notes

+2: both $I_{n,out1}$ and $I_{n,out2}$ algebraically equivalent to the reference (including $g_m$, $g_{mb}$, and $r_O$; equivalent mean-square / PSD forms $\overline{I_{n,out1}^2}$ and $\overline{I_{n,out2}^2}$ or reversed noise-source polarities with opposite overall sign are also acceptable if clearly stated), and the conclusion that the lemma does not hold in general because the required $V_n/I_n$ depends on $Z_1$, $Z_S$, and $s$, recovering $V_n = I_n/g_m$ only at low frequencies / small gate and source impedances ($|sC_{GS}(Z_1+Z_S)| \ll 1$ and $|sC_{GS}Z_S(g_{mb}+1/r_O)| \ll g_m$; exact for $Z_1 = Z_S = 0$). +1: correct conclusion that the lemma fails, together with either (i) an explicitly stated simplified derivation with $g_{mb} = 0$, $r_O \to \infty$ giving $I_{n,out1} = I_n[1 + sC_{GS}(Z_1+Z_S)]/[1 + g_mZ_S + sC_{GS}(Z_1+Z_S)]$ and $I_{n,out2} = g_mV_n/[1 + g_mZ_S + sC_{GS}(Z_1+Z_S)]$, or (ii) a single minor algebraic slip in one of the two full expressions. 0: correct expressions with no or an unclear conclusion on the lemma, or correct qualitative conclusion without valid expressions. -2 (asserted as fact): the lemma declared to hold unchanged ($V_n = I_n/g_m$ for all $Z_1$, $Z_S$), or $C_{GS}$ said to have no effect on the equivalence.
