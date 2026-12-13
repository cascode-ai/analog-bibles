# Golden Solution - R281

## Reference answer

At fixed $V_{DS}$, temperature and model parameters, the drain-voltage factor is independent of $V_{GS}$.

$$g_m=\left.\frac{\partial I_D}{\partial V_{GS}}\right|_{V_{DS},T}=\mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}(1-e^{-V_{DS}/V_T})=\frac{I_D}{V_T}.$$

$$g_m \approx \mu C_d\frac WL V_T e^{(V_{GS}-V_{TH})/V_T}\qquad (V_{DS}\gg V_T).$$

At $V_{DS}=4V_T$ the omitted exponential is about 0.0183.
- $g_m = \partial I_D/\partial V_{GS} = I_D/V_T$. (Note: numerically this equals $1/R_{on}$ of the same device at the same $V_{GS}$ in deep triode.)

## Grading notes

- +2: Derive $g_m=I_D/V_T$ or the equivalent saturation expression. Keeping the drain factor when differentiating is valid.
- +1: Correct differentiation with a minor coefficient slip, or an explanation of an extended slope factor $\zeta$ that identifies $\zeta=1$ in the given exponent but leaves the substitution unfinished.
- 0: Some correct differentiation followed by an incorrect final form. A generalized formula alone with no connection to the given model earns no credit.
- −2: Assert a strong-inversion square-law transconductance or $g_m=I_DV_T$.
