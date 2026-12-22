# Golden Solution - G064

## Reference answer

### DC output voltage

$V_O \approx 1.48\ \mathrm V$. The NMOS drain is at $5\ \mathrm V$, the gate is biased at $3\ \mathrm V$, and the body is grounded. The output is at the source, where $R$ and the ideal $200\ \mu\mathrm A$ current sink are connected in parallel to ground.

With $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$, source-node KCL and the saturated square law give
$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R},\qquad
V_O=3\ \mathrm V-V_t(V_O)-\sqrt{\frac{2I_D}{\beta}},
$$
where $V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr)$ because $V_{SB}=V_O$. For $R=100\ \mathrm{k\Omega}$, the solution is $V_O=1.4826\ \mathrm V$, with $I_D=214.83\ \mu\mathrm A$ and $V_t=0.82646\ \mathrm V$. The saturation check is $V_{DS}=5\ \mathrm V-V_O\approx 3.52\ \mathrm V>V_{GS}-V_t=\sqrt{2I_D/\beta}\approx 0.691\ \mathrm V>0$.

### Small-signal gain

The ideal current sink has zero incremental current, and $\lambda=0$ gives zero transistor output conductance. With $v_{gs}=v_i-v_o$ and $v_{bs}=-v_o$, source-node KCL gives
$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R},\qquad
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}+1/R}.
$$
At the bias point, $g_m=\sqrt{2\beta I_D}\approx621.84\ \mu\mathrm S$ and $g_{mb}=g_m\gamma/(2\sqrt{2\phi_f+V_O})\approx40.84\ \mu\mathrm S$. Thus
$$
\frac{v_o}{v_i}=\frac{621.84\ \mu\mathrm S}{(621.84+40.84+10.00)\ \mu\mathrm S}\approx 0.924.
$$

## Grading notes

- +2 points if $V_O$ is in $1.45$–$1.51\ \mathrm V$ and the gain is in $0.915$–$0.935$, with both the body effect and $R$ included.
- +1 point if one result has a small error, or if the extra approximately $15\ \mu\mathrm A$ through $R$ is neglected in the bias calculation (giving $V_O\approx 1.50\ \mathrm V$) and the gain formula is correct.
- 0 points if the gain formula is otherwise correct with the body-effect term omitted (gain approximately $0.98$), or if $V_O$ is correct and the gain is wrong.
- −2 points if any of the following is asserted as fact.
  - The gain exceeds $1$.
  - $R$ is in series with the source.
  - A formula such as $g_mR/(1+g_mR)$ is presented as including body effect and gives a gain error greater than $3\%$.
