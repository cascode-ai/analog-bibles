# Golden Solution - G056

## Reference answer

### Optimum collector current

For the grounded-emitter stage in Fig. 1, use the forward-active small-signal model with $r_b=0$, $r_\pi=\beta_0V_T/I_C$, and $r_o\simeq V_A/I_C$. The input current is $v_i/(R_S+r_\pi)$ and the small-signal collector load is $R_C\parallel r_o$. Thus

$$
\frac{v_o}{v_i}
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
=-\frac{\beta_0 R_C V_A I_C}
{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}.
$$

For $I_C>0$, the derivative of the gain magnitude has the sign of $\beta_0V_TV_A-R_SR_CI_C^2$. It changes from positive to negative at

$$
I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}
=\frac{26\,\mathrm V}{50\,\mathrm{k\Omega}}
=520\,\mathrm{\mu A}.
$$

### DC voltage drop across $R_C$

$$
V_{R_C}=I_{C,\mathrm{opt}}R_C
=(520\,\mathrm{\mu A})(50\,\mathrm{k\Omega})=26\,\mathrm V.
$$

At this bias, the collector voltage is $V_{CC}-26\,\mathrm V$. It must exceed the dc base voltage to keep the base–collector junction reverse biased.

### Voltage gain

At the optimum, the model gives $r_\pi=10\,\mathrm{k\Omega}$ and $r_o\simeq250\,\mathrm{k\Omega}$. Then $R_C\parallel r_o=(R_C^{-1}+r_o^{-1})^{-1}\simeq41.67\,\mathrm{k\Omega}$, and the gain formula above gives

$$
\frac{v_o}{v_i}\simeq
-\frac{200(41.67\,\mathrm{k\Omega})}{50\,\mathrm{k\Omega}+10\,\mathrm{k\Omega}}
=-138.9\approx-139.
$$

## Grading notes

- +2 points for $I_C\approx520\,\mathrm{\mu A}$, a drop of about $26\,\mathrm V$, and a gain of about $-139$. Accept magnitudes from 135 to 143. The sign may be omitted only if the inversion is stated or obvious.
- +1 point for the correct current and drop with an arithmetic slip in the gain, or for using $\beta_0+1$ in place of $\beta_0$ with consistent results.
- 0 points for a correct method with two of the three results wrong through slips.
- −2 points for asserting any of the following as fact. An optimum current obtained from an incorrect formula, such as one that omits $r_o$ and gives a monotonically increasing magnitude with no finite optimum. A gain off by more than about 10% due to a formula error. A voltage drop calculated using an incorrect current.
