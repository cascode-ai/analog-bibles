# Detailed solution - G056

Treat $I_C$ as the adjustable dc collector current. Use the forward-active small-signal model to find the current that maximizes $|v_o/v_i|$, then use that current to calculate the dc drop and the signed gain.

### 1. Express the gain in terms of $I_C$

In Fig. 1, $v_i$ drives the base through $R_S$, the emitter is grounded, and $v_o$ is the collector voltage with respect to ground. The ideal supply $V_{CC}$ is at small-signal ground. The collector sees $R_C$ to the supply and $r_o$ to the emitter, so its small-signal load is $R_C\parallel r_o$.

In forward-active operation, the hybrid-$\pi$ model gives

$$
g_m=\frac{I_C}{V_T},\qquad
r_\pi=\frac{\beta_0}{g_m}=\frac{\beta_0 V_T}{I_C},\qquad
r_o\simeq\frac{V_A}{I_C}.
$$

Here $g_m$ is the transconductance, $r_\pi$ is the small-signal base–emitter resistance, and $r_o$ is the collector–emitter output resistance in the usual Early-effect approximation. With $r_b=0$, the input loop gives $v_i=i_b(R_S+r_\pi)$ and $v_\pi=i_br_\pi$, where $i_b$ is the small-signal base current and $v_\pi$ is the small-signal base–emitter voltage. The controlled current $g_m v_\pi$ flows from collector to emitter, giving

$$
v_o=-g_mv_\pi(R_C\parallel r_o).
$$

Using $g_mr_\pi=\beta_0$ and $R_C\parallel r_o=R_CV_A/(V_A+I_CR_C)$ within the adopted model gives

$$
\frac{v_o}{v_i}
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi}
=-\frac{\beta_0R_CV_AI_C}{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}.
$$

### 2. Find the maximum gain magnitude

Let $D(I_C)=(V_A+I_CR_C)(I_CR_S+\beta_0V_T)$. The gain magnitude is a positive constant times $I_C/D(I_C)$. The quotient rule gives

$$
\frac{d}{d I_C}\!\left(\frac{I_C}{D(I_C)}\right)
=\frac{D(I_C)-I_C D'(I_C)}{D(I_C)^2}
=\frac{\beta_0V_TV_A-R_SR_CI_C^2}{D(I_C)^2}.
$$

For positive $I_C$, the numerator decreases through zero once. The gain magnitude therefore rises below that current and falls above it in the model. The positive root gives the maximum if the bias can be set in the forward-active region.

$$
I_{C,\mathrm{opt}}
=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}
=\sqrt{\frac{200(0.026\,\mathrm V)(130\,\mathrm V)}
{(50\,\mathrm{k\Omega})^2}}
=\frac{26\,\mathrm V}{50\,\mathrm{k\Omega}}
=520\,\mathrm{\mu A}.
$$

### 3. Calculate the dc voltage drop and check the bias condition

The sole dc path from the supply to the collector is through $R_C$, so its current is $I_C$. The drop from the supply to the collector at the optimum is

$$
V_{R_C}=I_{C,\mathrm{opt}}R_C
=(520\,\mathrm{\mu A})(50\,\mathrm{k\Omega})
=26\,\mathrm V.
$$

The resulting dc collector voltage is $V_C=V_{CC}-26\,\mathrm V$. For the base–collector junction to be reverse biased at this operating point, $V_C>V_B$, where $V_B$ is the dc base voltage. In this grounded-emitter circuit at the optimum, the supply must therefore satisfy $V_{CC}>26\,\mathrm V+V_B$. The problem leaves the supply voltage and dc base voltage unspecified.

### 4. Evaluate the small-signal gain

Substituting the optimum current into the model relations in step 1 gives

$$
\begin{aligned}
g_m&=\frac{520\,\mathrm{\mu A}}{26\,\mathrm{mV}}
=20\,\mathrm{mA/V},\\
r_\pi&=\frac{200}{20\,\mathrm{mA/V}}=10\,\mathrm{k\Omega},\\
r_o&\simeq\frac{130\,\mathrm V}{520\,\mathrm{\mu A}}
=250\,\mathrm{k\Omega}.
\end{aligned}
$$

The optimum condition $R_CR_SI_C^2=\beta_0V_TV_A$ is equivalent in this model to $R_C/r_o=r_\pi/R_S$. Both ratios are $0.20$ at the calculated current. With $R_C\parallel r_o=(R_C^{-1}+r_o^{-1})^{-1}\simeq41.67\,\mathrm{k\Omega}$, the gain formula from step 1 gives

$$
\frac{v_o}{v_i}\simeq
-\frac{200(41.67\,\mathrm{k\Omega})}{50\,\mathrm{k\Omega}+10\,\mathrm{k\Omega}}
=-138.9\approx-139.
$$

The negative sign follows from the increase in collector current and the resulting decrease in collector voltage for a positive input increment.
