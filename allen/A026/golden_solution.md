# Golden Solution - A026

## Reference answer

$i_D = \dfrac{\mu_nC_{ox}W}{L}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\dfrac{v_{DS}^2}{2}\right]$ (valid in the triode region, $v_{GS} \ge V_{T0}$ and $0 \le v_{DS} \le \dfrac{v_{GS} - V_{T0}}{1+\alpha}$).

- Local inversion charge magnitude: $Q_I(y) = C_{ox}[v_{GS} - V_{T0} - (1+\alpha)v(y)]$.
- Drift current relation $i_D = W\mu_nQ_I(y)\,\dfrac{dv}{dy}$ integrated from source ($y=0$, $v=0$) to drain ($y=L$, $v=v_{DS}$): $\displaystyle\int_0^L i_D\,dy = W\mu_nC_{ox}\int_0^{v_{DS}}[v_{GS} - V_{T0} - (1+\alpha)v]\,dv \;\Rightarrow\; i_DL = W\mu_nC_{ox}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\dfrac{v_{DS}^2}{2}\right]$.
- Consequence (optional): the current peaks at pinch-off ($Q_I(L)=0$), where $v_{DS(\mathrm{sat})} = \dfrac{v_{GS} - V_{T0}}{1+\alpha}$ and $i_{D(\mathrm{sat})} = \dfrac{\mu_nC_{ox}W}{2(1+\alpha)L}(v_{GS} - V_{T0})^2$, lowering both saturation voltage and saturation current by the factor $1+\alpha$.

## Grading notes

+2: the expression above from a correct integration with $V_{T0} + \alpha v$ substituted in $Q_I$. The saturation remarks are not required. +1: correct result with a minor notational slip (e.g. limits not shown). 0: correct setup with an algebra error in the final coefficient (e.g. $(1+\alpha)$ applied to the linear term). −2 (asserted as fact): the $\alpha$ term dropped or given as $(1-\alpha)$, $\alpha$ multiplying $v_{GS}$, or a final expression that does not reduce to the given one for $\alpha = 0$.
