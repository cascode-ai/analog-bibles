# Golden Solution - G055

## Reference answer

Assume forward-active operation and the hybrid-$\pi$ small-signal model. The emitter is at ac ground, $r_b=0$, and all resistances and currents below are positive.

$$
\frac{v_o}{v_i}
= -\frac{r_\pi}{R_S+r_\pi}\,g_m\,(R_C\parallel r_o)
= -\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
= -\frac{\beta_0R_CV_AI_C}{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)},
$$

with $g_m=I_C/V_T$, $r_\pi=\beta_0V_T/I_C$, and $r_o=V_A/I_C$.

The optimum current is

$$
I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}},
$$

and it satisfies $R_C/r_o=r_\pi/R_S$.

The gain at this current is

$$
\left|\frac{v_o}{v_i}\right|_{\max}
=\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}
=\frac{V_A}{V_T}\frac{x^2}{(1+x)^2},
$$

where

$$
x=\frac{I_{C,\mathrm{opt}}R_C}{V_A}
=\sqrt{\frac{\beta_0V_TR_C}{V_AR_S}}.
$$

The signed voltage gain is the negative of this magnitude because the common-emitter stage inverts.

For the optimization, write

$$
\left|\frac{v_o}{v_i}\right|
=\beta_0R_CV_A\frac{I_C}{D(I_C)},
$$

where

$$
D(I_C)=R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A.
$$

Setting the derivative to zero gives $D=I_CD'$, hence

$$
R_CR_SI_C^2=\beta_0V_TV_A,
$$

which yields the stated $I_{C,\mathrm{opt}}$.

At very low $I_C$, $r_\pi\gg R_S$ and $r_o\gg R_C$, so $v_o/v_i\approx-g_mR_C=-I_CR_C/V_T$. The transconductance is too small, and the gain magnitude is proportional to $I_C$. At very high $I_C$, $r_\pi\ll R_S$, so the input divider contributes a factor proportional to $1/I_C$. Also $r_o=V_A/I_C$ becomes smaller than $R_C$, so $R_C\parallel r_o$ decreases approximately as $1/I_C$. These effects make the gain magnitude fall.

## Grading notes

Four parts have equal weight: (1) the gain expression, (2) $I_{C,\mathrm{opt}}$, (3) the qualitative explanation at low and high current, and (4) the gain at the optimum. A complete answer earns +2 when all four parts are correct. Any algebraically equivalent form is accepted, including a form that retains $r_\pi$, $g_m$, and $r_o$ when their $I_C$ dependence is stated. A minor slip such as omitting the gain sign, or giving the maximum only as $-\beta_0(R_C\parallel r_o)/(R_S+r_\pi)$ evaluated at $I_{C,\mathrm{opt}}$ without simplifying, earns +1. An answer with about half of the parts correct earns 0. A wrong optimum-current formula, such as $\sqrt{V_AV_T/(R_SR_C)}$ without $\beta_0$, a claim that the gain increases monotonically with $I_C$, neglect of $r_o$ in an optimization that should have a finite optimum, or attributing the high-current fall only to transistor saturation receives −2 when asserted as fact.
