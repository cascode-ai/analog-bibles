# Golden Solution - G180

## Reference answer

The MOS version's transconductance varies because strong-inversion MOS $g_m$ grows only as the square root of the bias current. A constant total tail current therefore does not give a constant total transconductance: for matched pairs ($k'_n(W/L)_n = k'_p(W/L)_p$), in the transition region where the current is shared, the stage transconductance rises by a factor of up to $\sqrt{2}$ (about 41% higher than when only one pair conducts).

- Bipolar: each pair's transconductance $G_m = I_{\text{pair}}/(2V_T)$ is proportional to its tail current (assuming $\alpha \approx 1$). With $I_p + I_n = I$ constant, the total transconductance $G_{m,\text{tot}} = (I_p + I_n)/(2V_T) = I/(2V_T)$ for any split, so it is independent of $V_{IC}$.
- MOS in strong inversion: from the square law, a pair with tail current $I_{\text{pair}}$ has $G_m = \sqrt{2k'(W/L)(I_{\text{pair}}/2)} = \sqrt{k'(W/L)I_{\text{pair}}}$ (where $k' = \mu C_{ox}$). With the two pairs sized for equal $k'(W/L)$, $G_{m,\text{tot}} = \sqrt{k'(W/L)}\,(\sqrt{I_p} + \sqrt{I_n})$ subject to $I_p + I_n = I$:
  - one pair active ($V_{IC}$ far from the transition): $\sqrt{k'(W/L)I}$;
  - equal split (middle of the transition, $I_p = I_n = I/2$): $2\sqrt{k'(W/L)(I/2)} = \sqrt{2}\sqrt{k'(W/L)I}$.
- Because $V_{IC}$ controls how the constant current $I$ splits between the two pairs, $G_{m,\text{tot}}$ (and hence the op amp's gain and unity-gain frequency) varies with $V_{IC}$. If the n- and p-channel pairs do not have equal $k'(W/L)$ (e.g., because $\mu_n \neq \mu_p$ and the aspect ratios are not scaled to compensate), then $G_{m,\text{tot}} = \sqrt{k'_p(W/L)_p I_p} + \sqrt{k'_n(W/L)_n I_n}$ also differs between the two ends of the $V_{IC}$ range (and still peaks inside the transition at $\sqrt{[k'_p(W/L)_p + k'_n(W/L)_n]I}$). The constant-$G_m$ property relied on the linear $g_m$–$I$ relation (or on weak inversion, where MOS $g_m \propto I$ as well).

## Grading notes

+2: explanation that MOS strong-inversion $g_m \propto \sqrt{I}$ (not $\propto I$), so with a constant total current the sum $\sqrt{I_p} + \sqrt{I_n}$ depends on how the current is split, which changes with $V_{IC}$; the bipolar case is constant because $g_m \propto I$. Noting that $G_{m,\text{tot}}$ peaks by a factor of $\sqrt{2}$ (about 41% higher) when matched pairs share the current equally is a plus but not required, since the question asks only why. +1: $g_m \propto \sqrt{I}$ stated without linking it to the split of a constant total current, or only the mobility (n vs p) mismatch mentioned together with a vague $\sqrt{I}$ remark. 0: only "the n and p devices have different mobilities" (a valid but secondary effect) with no $\sqrt{I}$ argument. -2 (asserted as fact): claims that MOS strong-inversion $g_m$ is proportional to current, that the transconductance decreases (rather than increases) in the transition region for matched pairs, or that the variation is due to the body effect alone.
