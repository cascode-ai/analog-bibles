# Golden Solution - R205

## Reference answer

### Weaker cross-coupling

Assume a symmetric circuit, output polarity $V_{out}=V_X-V_Y$ (left minus right), a complementary rail-to-rail differential sweep $V_{in2}=V_{DD}-V_{in1}$ (input common mode $V_{DD}/2$), and square-law devices with $\lambda=\gamma=0$. Let $\beta_n=\mu_nC_{ox}(W/L)_{1,2}$, $\beta_5=\mu_pC_{ox}(W/L)_{5,6}$, $\beta_3=\mu_pC_{ox}(W/L)_{3,4}$, $I_{SS}$ be the saturated tail current of $M_7$, and $d=V_{in1}-V_{in2}=2V_{in1}-V_{DD}$. For $\beta_3<\beta_5$ under these conditions, $V_{out}$ falls as $V_{in1}$ rises and is antisymmetric about $V_{DD}/2$. Its central slope is

$$
\left.\frac{dV_{out}}{dV_{in1}}\right|_{V_{DD}/2}
=-\frac{2g_{m1}}{g_{m5}-g_{m3}}.
$$

- At full steering, one output is at $V_{DD}$ and the diode-connected load carrying the tail current sets the other output. The endpoints are $\pm(|V_{THP}|+\sqrt{2I_{SS}/\beta_5})$, positive at low $V_{in1}$.
- For $\sqrt{2I_{SS}/(\beta_5+\beta_3)}<|V_{THP}|$, the vertical segments at the center boundaries represent neutral voltage intervals at fixed inputs. Their input width is zero, and the two sweep directions coincide in the example.

### Stronger or critical cross-coupling

For $\beta_3>\beta_5$, the symmetric point is unstable. If tail current and voltage headroom allow both thresholds to be reached, the two sweep directions switch at different inputs. At $\beta_3=\beta_5$, the ideal central gain equation is singular.

![Example differential output versus input 1, showing the ideal transitions and hysteresis branches](/q/R205/solution-transfer.svg)

## Grading notes

- +2: Inverting curve with central gain magnitude $g_{m1}/(g_{m5}-g_{m3})$, endpoints $\pm(|V_{THP}|+\sqrt{2I_{SS}/\beta_5})$ or an equivalent description, and recognition that stronger cross-coupling gives latching and can produce hysteresis. Use $W_3/W_5$ for the strength comparison when the lengths are equal.
- +1: Correct curve for weaker cross-coupling with the other sizing case omitted, or with incorrect endpoints.
- 0: Generic diode-load S-curve with gain $g_{m1}/g_{m5}$.
- -2 if asserted as fact: Claims hysteresis in the weaker-cross-coupling regime above, uses $g_{m1}/(g_{m5}+g_{m3})$, or sketches a non-inverting curve.
