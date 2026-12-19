# Golden solution - G047

## Reference answer

The series pair has the same DC channel current as a single transistor of width $W$ and channel length $L_1+L_2$. In Fig. 1, $M_1$ connects the lower terminal $V_S$ to the junction $V_X$, and $M_2$ connects $V_X$ to the upper terminal $V_D$. Both gates are at $V_G$. Use the NMOS convention $V_D\ge V_S$ and the long-channel square-law model.

With body effect and channel-length modulation neglected, both devices have the same threshold $V_t$ and process parameter $k'=\mu_n C_{\mathrm{ox}}$ (electron mobility times oxide capacitance per unit area). A device of length $L$ with source and drain potentials $a\le b$ has current

$$
I_D=\frac{k'W}{L}\int_a^b g(V)\,dV,\qquad
g(V)=\max(V_G-V_t-V,0).
$$

In saturation the integral ends effectively at the pinch-off potential $V_G-V_t$. With positive series current, $V_S<V_X<V_D$ and $V_X<V_G-V_t$, since $M_2$ must be on. Thus $M_1$ is in triode.

The two devices carry the same current. Adding their length-weighted current equations gives

$$
\begin{aligned}
I_D(L_1+L_2)
&=k'W\left[\int_{V_S}^{V_X}g(V)\,dV+\int_{V_X}^{V_D}g(V)\,dV\right]\\
&=k'W\int_{V_S}^{V_D}g(V)\,dV .
\end{aligned}
$$

With $V_{\mathrm{ov}}=V_G-V_S-V_t$ and $V_{DS}=V_D-V_S$, the resulting current is

$$
I_D=\frac{k'W}{L_1+L_2}
\begin{cases}
0, & V_{\mathrm{ov}}\le 0 \quad\text{(cutoff)},\\
V_{\mathrm{ov}}V_{DS}-V_{DS}^2/2, &
V_{\mathrm{ov}}>0,\ 0\le V_{DS}<V_{\mathrm{ov}} \quad\text{(triode)},\\
V_{\mathrm{ov}}^2/2, &
V_{\mathrm{ov}}>0,\ V_{DS}\ge V_{\mathrm{ov}} \quad\text{(saturation)}.
\end{cases}
$$

In cutoff the lower-potential terminal cannot support channel conduction. The three branches match those of a single device of length $L_1+L_2$ at the same terminal biases.

## Grading notes

- +2 for a proof covering all operating regions. Accept either an integral or charge argument with the clipped integrand, or explicit algebra for both cases of $M_2$ in saturation and in triode. Note that $M_1$ is in triode whenever the stack carries current, or give an equivalent condition. Explain the role of neglecting body effect.
- +1 for correct algebra proving only one case, typically $M_2$ in saturation, or for an integral argument that omits saturation.
- 0 for a plausibility argument such as “the resistances add” without a derivation.
- −2 for asserting that $M_1$ can be saturated while $M_2$ conducts, obtaining $L_1L_2/(L_1+L_2)$ by incorrectly adding reciprocal lengths, or asserting that the source-referenced square-law proof remains exact with body effect while keeping $M_2$'s threshold fixed at the same value as $M_1$'s despite its source bias at $V_X$. Accept the separate observation that the equivalence can hold exactly with body effect in a bulk-referenced charge-sheet model with a common bulk potential, the same local charge law for both devices, and no channel-length modulation.
