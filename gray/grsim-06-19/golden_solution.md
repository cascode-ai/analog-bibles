# Golden Solution - grsim-06-19

## Reference answer

To first order, $A^+ = v_o/v_{dd} \approx +1$ and $A^- = v_o/v_{ss} \approx 0$: the output follows the positive supply almost one-for-one and is nearly insensitive to the negative supply. Hence $PSRR^+ = A_{dm}/A^+ \approx A_{dm} \approx g_{m1}R_o$ (modest, equal to the open-loop differential gain), while $PSRR^- = A_{dm}/|A^-|$ is very large.

How the bias voltages track the supplies ([Fig. 2]):
- Because $I_{BIAS}$ is ideal, $V_{BIAS1}$ sits one fixed diode drop ($M_{102}$) below $V_{DD}$: $v_{b1} = v_{dd}$ and $v_{b1}$ is independent of $v_{ss}$. The tail source $M_5$ therefore keeps $v_{sg5} = 0$ and couples to $v_{dd}$ only through $r_{o5}$.
- $V_{BIAS2}$ (diode $M_{105}$ plus triode $M_{106}$) and $V_{BIAS3}$ (diode $M_{107}$) are driven by cascoded p-channel current copies ($M_{103}/M_{104}$, $M_{109}/M_{108}$) of high output resistance $R_{cas} \approx g_m r_o^2$. They therefore sit at nearly fixed voltages above $-V_{SS}$, tracking $v_{ss}$ to within $O(1/(g_m r_o)^2)$ and remaining almost independent of $v_{dd}$.

Exact half-circuit symmetry under perfect matching (both inputs at ac ground):
- For any common-mode or supply excitation ($v_{dd}$ or $v_{ss}$), setting $v_{f2} = v_{f1}$, $v_{d4} = v_{g3}$, and $v_o = v_m$ (where $v_m$ is the mirror input node, drain/gate of $M_{3A}$) gives every matched transistor pair identical terminal voltages and currents. Equivalently, KCL at the output node gives $(i_{cm} + v_m/R_{down}) + (v_m - v_o)/R_{up} = i_{cm} + v_o/R_{down} \Rightarrow v_o = v_m$, where $R_{down} \approx g_{m2A}r_{o2A}(r_{o2}\parallel r_{o12})$ and $R_{up} \approx g_{m4A}r_{o4A}r_{o4}$. Thus $v_o = v_m = v_{dd} - i_{d1A}R_{\mathrm{mirror,in}}$ with $R_{\mathrm{mirror,in}} \approx 1/g_{m3} + 1/g_{m3A}$ ($= 2/g_{m3}$ for identical $M_3, M_{3A}$).

Effect of $v_{dd}$ ($A^+$):
- $M_5$'s current increases by $\Delta i_{sd5} \approx v_{dd}/r_{o5}$ and splits equally between $M_1$ and $M_2$, reducing the cascode currents by $i_{d1A} = i_{d2A} \approx -v_{dd}/(2r_{o5})$. This common-mode current cancels in the differential output KCL (so it is not amplified by $R_o$), while reducing the diode drops across $M_3$–$M_{3A}$ and lifting the mirror input slightly above $v_{dd}$:
  $$A^+ = \frac{v_o}{v_{dd}} = \frac{v_m}{v_{dd}} \approx 1 + \frac{1}{2r_{o5}}\left(\frac{1}{g_{m3}} + \frac{1}{g_{m3A}}\right) = 1 + \frac{1}{g_{m3}r_{o5}} \approx +1 .$$

Effect of $v_{ss}$ ($A^-$):
- The sources and gates of $M_{11}$, $M_{12}$ and the gates of $M_{1A}$, $M_{2A}$ move together with $v_{ss}$, so the folding nodes track $v_{ss}$ (lagging slightly by $-v_{ss}/(g_{m1A}r_{o1A})$ due to $v_{ds1A} \approx -v_{ss}$).
- The input-pair common-source node is **not** fixed at ground: because $M_5$ is a high-impedance tail current source, the common-source node floats up by $v_{cs} \approx v_{ss}/(g_{m1}r_{o1})$ so that $g_{m1}v_{cs}$ cancels the $v_{ss}/r_{o1}$ drain modulation, leaving only $\Delta i_{sd1} = \Delta i_{sd2} \approx -v_{ss}/(2g_{m1}r_{o1}r_{o5})$.
- Combining this with the $O(1/(g_m r_o)^2)$ currents in $M_{11}$ from $v_{f1}-v_{ss}$ through $r_{o11}$ and from the finite cascode output resistance $R_{cas,108} \approx g_{m108}r_{o108}r_{o109}$ of the $V_{BIAS3}$ branch (mirror ratio $K = (W/L)_{11}/(W/L)_{107}$) gives
  $$A^- = \frac{v_o}{v_{ss}} = \frac{v_m}{v_{ss}} \approx \frac{2}{g_{m3}}\left(\frac{K}{g_{m108}r_{o108}r_{o109}} + \frac{1}{g_{m1A}r_{o1A}r_{o11}} - \frac{1}{2g_{m1}r_{o1}r_{o5}}\right) \approx 0 .$$

Numerical and SPICE check: with $k_n' = 194\ \mu\mathrm{A/V^2}$, $k_p' = 64.7\ \mu\mathrm{A/V^2}$, $V_{tn} = 0.6\text{ V}$, $V_{tp} = -0.8\text{ V}$, $L = 0.82\ \mu\mathrm{m}$, $\lambda_n = 0.024\ \mathrm{V^{-1}}$, $\lambda_p = 0.049\ \mathrm{V^{-1}}$, $\pm 2.5\text{ V}$ supplies, $|V_{ov}| \approx 0.2\text{ V}$, $|I_{D5}| = I_{D11} = I_{D12} = 200\ \mu\mathrm{A}$ ($100\ \mu\mathrm{A}$ elsewhere, $K = 2$), and $M_{106}$ in triode ($V_{DS106} \approx 0.30\text{ V}$):
- Ideal-parameter small-signal nodal analysis (full Fig. 2 bias): $A_{dm} \approx 2.12\times 10^4$, $A^+ \approx +1.010$ (formula $+1.010$), $A^- \approx +7.0\times 10^{-5}$ (formula $+7.1\times 10^{-5}$; or $-2.4\times 10^{-5}$ if the bias circuit is replaced by ideal rail-following sources).
- Unloaded ngspice Level-1 simulation at matched bias ($v_o = v_m = 0.515\text{ V}$): $A_{dm} = 2.76\times 10^4$, $A^+ = +1.009$, $A^- = +5.6\times 10^{-5}$ ($PSRR^+ \approx 2.73\times 10^4$ or $89\text{ dB}$, $PSRR^- \approx 4.9\times 10^8$ or $174\text{ dB}$); at $v_o = 0\text{ V}$ (systematic drain-voltage mismatch): $A_{dm} = 2.82\times 10^4$, $A^+ = +0.969$, $A^- = +0.025$.

## Grading notes

A valid SPICE simulation with all op-amp transistors saturated and only $M_{106}$ in triode shows the output following $V_{DD}$ almost one-for-one ($A^+ \approx 0.9\text{--}1.1$ at low frequency: slightly above $1$ when unloaded and matched at $V_o = V_m$, or slightly below $1$ when $V_o \neq V_m$) and nearly rejecting $-V_{SS}$ ($|A^-| \ll 1$: typically $< 10^{-3}$ when $V_o \approx V_m$, and up to a few $10^{-2}$ when $V_o$ differs from $V_m$ such as $V_o = 0\text{ V}$). Because models and supply voltages are student-chosen, exact numerical values depend on sizing and operating point, but hand calculations and SPICE simulations must agree for the chosen design.
- **+2**: $A^+ \approx +1$ and $A^- \approx 0$ with a sound physical explanation (bias-voltage rail referencing, half-circuit symmetry $v_o = v_m$ or equivalent output KCL, mirror tracking $V_{DD}$, and suppression/cancellation of $v_{ss}$ paths) plus agreeing SPICE simulation with all operating-region constraints verified.
- **+1**: Correct supply gains ($A^+ \approx +1$, $A^- \approx 0$) with an incomplete or partly inaccurate small-signal mechanism (e.g., treating the common-source node as fixed ground for $v_{ss}$ or omitting bias-circuit coupling), or missing/loaded SPICE comparison.
- **0**: One supply gain correct and the other wrong (e.g., $A^+ \approx +1$ correct while claiming $A^- \approx 1$, or vice versa).
- **-1**: Both supply gains wrong (e.g., a resistive-divider estimate $A^\pm \approx 0.5$ for both) while demonstrating partial understanding of bias rail referencing or small-signal modeling.
- **-2**: Supplies swapped ($A^+ \approx 0$, $A^- \approx +1$), or both gains claimed $\approx A_{dm}$, or fundamentally wrong analysis.
