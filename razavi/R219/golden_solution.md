# Golden solution - R219

## Reference answer

Yes. Apply the lemma with $\lambda=0$ to a matched NMOS pair with grounded bulks, as in the textbook convention. Both devices share $V_{SB}=V_P$ and have equal $g_m$ and $g_{mb}$ at the symmetric bias point. The ideal tail gives
$$0=\Delta I_1+\Delta I_2=g_m(\Delta V_{in1}+\Delta V_{in2})-2(g_m+g_{mb})\Delta V_P.$$
The input sum is zero, hence $\Delta V_P=0$ to first order.

## Grading notes

- +2: Answers yes and explains why the shared $V_{SB}$ preserves symmetry, or shows $\Delta V_P=0$ with small-signal equations or matched Thévenin equivalents.
- +1: Answers yes by symmetry without discussing the body-effect term.
- 0: Answers yes without reasoning, or gives a hedged answer with partly correct analysis.
- -2 (asserted as fact): Claims body effect makes P move to first order under the stated differential input.
