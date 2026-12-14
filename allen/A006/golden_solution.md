# Golden Solution - A006

## Reference answer

$$
\frac{i_{out}}{i_{in}}=-\frac{r_mR_1}{R_3(R_1+R_2-r_m)},
\qquad R_1+R_2\ne r_m.
$$

1. Move the ideal source at the $R_2$–$R_3$ junction into both resistor branches and ground the original junction. In each branch the source holds the terminal formerly at the junction at $-r_mi$.
2. The copy in the $R_2$ branch carries $i$ and contributes a drop of $-r_mi$ in the direction of $i$. Replace it with $-r_m$, so the branch resistance is $R_2-r_m$.
3. The input current divider gives $i/i_{in}=R_1/(R_1+R_2-r_m)$. The output loop gives $i_{out}/i=-r_m/R_3$ by Ohm's law in the indicated downward direction. The product gives the stated gain.

## Grading notes

+2: $-r_mR_1/[R_3(R_1 + R_2 - r_m)]$ or an equivalent form, with the effective $R_2 - r_m$ (from substitution or KCL) and $R_3$ not loading the divider. Using KCL/KVL instead of rearrangement/substitution with the correct result: +1 (the method asked for is missing). +1 also: correct result with a minor slip that does not change it. 0: correct reduction and divider with an algebra or sign slip in the final line. −2 (asserted as fact): $R_2 + r_m$ in the denominator (source polarity misread), $R_3$ included in the current divider, $i_{out}$ taken as positive $r_mi/R_3$ from a misread polarity, or the controlling current taken as a current other than the one in $R_2$.
