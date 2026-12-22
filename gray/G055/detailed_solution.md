# Detailed solution - G055

Assume the transistor remains in forward-active operation and use the hybrid-$\pi$ small-signal model with $r_b=0$ and $V_T=kT/q$. The emitter is directly grounded, and the source voltage $v_i$ reaches the base through $R_S$. The collector connects through $R_C$ to the dc supply $V_{CC}$, which is at ac ground in the small-signal circuit. The output $v_o$ is the collector voltage relative to ground.

### Step 1 — Gain expression

With $r_b=0$, $R_S$ and $r_\pi$ form the input divider,

$$
v_\pi=v_i\frac{r_\pi}{R_S+r_\pi}.
$$

The controlled current $g_mv_\pi$ flows from collector to emitter. Both $R_C$ and $r_o$ connect the collector to ac ground, so the collector voltage is $-g_mv_\pi(R_C\parallel r_o)$. Therefore,

$$
\frac{v_o}{v_i}
=-\frac{r_\pi}{R_S+r_\pi}\,g_m\,(R_C\parallel r_o)
=-\frac{\beta_0(R_C\parallel r_o)}{R_S+r_\pi},
$$

where $g_mr_\pi=\beta_0$. Using

$$
g_m=\frac{I_C}{V_T},\qquad
r_\pi=\frac{\beta_0V_T}{I_C},\qquad
r_o=\frac{V_A}{I_C},
$$

and

$$
R_C\parallel r_o
=\frac{R_C(V_A/I_C)}{R_C+V_A/I_C}
=\frac{R_CV_A}{V_A+I_CR_C},
$$

gives

$$
\boxed{\frac{v_o}{v_i}
=-\frac{\beta_0R_CV_AI_C}
{(V_A+I_CR_C)(I_CR_S+\beta_0V_T)}}.
$$

This expression includes both the input-divider loss and the finite-output-resistance loading.

### Step 2 — Optimum collector current

For positive $I_C$, maximize the magnitude. Define

$$
\left|\frac{v_o}{v_i}\right|
=\beta_0R_CV_A\,\frac{I_C}{D(I_C)},
$$

with

$$
\begin{aligned}
D(I_C)
&=(V_A+I_CR_C)(I_CR_S+\beta_0V_T)\\
&=R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A.
\end{aligned}
$$

Differentiating $I_C/D$ gives

$$
\frac{d}{dI_C}\left(\frac{I_C}{D}\right)
=\frac{D-I_CD'}{D^2}.
$$

At an interior optimum, $D=I_CD'$. Substitution gives

$$
R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C+\beta_0V_TV_A
=2R_CR_SI_C^2+(V_AR_S+\beta_0V_TR_C)I_C,
$$

so

$$
R_CR_SI_C^2=\beta_0V_TV_A.
$$

Therefore

$$
\boxed{I_{C,\mathrm{opt}}=\sqrt{\frac{\beta_0V_TV_A}{R_SR_C}}}.
$$

Because the gain magnitude tends to zero as $I_C\to0^+$ and as $I_C\to\infty$, this stationary point is the global maximum for the positive-parameter model. At the optimum,

$$
\frac{R_C}{r_o}
=\frac{I_CR_C}{V_A}
=\frac{\beta_0V_T}{I_CR_S}
=\frac{r_\pi}{R_S},
$$

which shows the balance between output loading and input attenuation.

### Step 3 — Gain at the optimum

Divide the numerator and denominator of $I_C/D(I_C)$ by $I_C$ to express the gain magnitude using $D(I_C)/I_C$.

$$
\frac{I_C}{D(I_C)}=\frac{1}{D(I_C)/I_C},\qquad
\frac{D(I_C)}{I_C}
=R_CR_SI_C+V_AR_S+\beta_0V_TR_C+\frac{\beta_0V_TV_A}{I_C}.
$$

At $I_C=I_{C,\mathrm{opt}}$, the condition $R_CR_SI_C^2=\beta_0V_TV_A$ makes the first and last terms equal. Each is $\sqrt{\beta_0V_TV_AR_SR_C}$. Thus

$$
\begin{aligned}
\frac{D(I_{C,\mathrm{opt}})}{I_{C,\mathrm{opt}}}
&=V_AR_S+\beta_0V_TR_C+2\sqrt{\beta_0V_TV_AR_SR_C}\\
&=\left(\sqrt{V_AR_S}+\sqrt{\beta_0V_TR_C}\right)^2.
\end{aligned}
$$

Let

$$
x=\frac{I_{C,\mathrm{opt}}R_C}{V_A}
=\sqrt{\frac{\beta_0V_TR_C}{V_AR_S}}.
$$

Using the simplified denominator in the gain magnitude gives

$$
\boxed{\left|\frac{v_o}{v_i}\right|_{\max}
=\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}
=\frac{V_A}{V_T}\frac{x^2}{(1+x)^2}}.
$$

The signed gain is

$$
\boxed{\left.\frac{v_o}{v_i}\right|_{\mathrm{opt}}
=-\frac{\beta_0V_AR_C}
{\left(\sqrt{\beta_0V_TR_C}+\sqrt{V_AR_S}\right)^2}}.
$$

### Step 4 — Why the gain falls at both extremes

- Very low $I_C$: $r_\pi=\beta_0V_T/I_C\gg R_S$ and $r_o=V_A/I_C\gg R_C$. Thus the input divider is nearly unity and the collector load is nearly $R_C$, so
  $$
  \frac{v_o}{v_i}\approx-g_mR_C=-\frac{I_CR_C}{V_T}.
  $$
  The transconductance is too small, so the gain magnitude rises approximately linearly with $I_C$.

- Very high $I_C$: $r_\pi\ll R_S$, so the input divider contributes $r_\pi/(R_S+r_\pi)\approx\beta_0V_T/(I_CR_S)$, which decreases as $1/I_C$. Also $r_o=V_A/I_C\ll R_C$, so $R_C\parallel r_o\approx V_A/I_C$. The gain therefore decreases toward zero, with both the input attenuation and the output loading contributing to the fall.
