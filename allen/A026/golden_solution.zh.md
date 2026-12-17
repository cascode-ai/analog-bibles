$i_D = \dfrac{\mu_nC_{ox}W}{L}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\dfrac{v_{DS}^2}{2}\right]$（适用于线性区：$v_{GS} \ge V_{T0}$ 且 $0 \le v_{DS} \le \dfrac{v_{GS} - V_{T0}}{1+\alpha}$）。

- 局部反型电荷面密度幅值：$Q_I(y) = C_{ox}[v_{GS} - V_{T0} - (1+\alpha)v(y)]$。
- 由漂移电流关系 $i_D = W\mu_nQ_I(y)\,\dfrac{dv}{dy}$ 从源端（$y=0$，$v=0$）到漏端（$y=L$，$v=v_{DS}$）积分：$\displaystyle\int_0^L i_D\,dy = W\mu_nC_{ox}\int_0^{v_{DS}}[v_{GS} - V_{T0} - (1+\alpha)v]\,dv \;\Rightarrow\; i_DL = W\mu_nC_{ox}\left[(v_{GS} - V_{T0})v_{DS} - (1+\alpha)\dfrac{v_{DS}^2}{2}\right]$。
- 推论（选做）：电流在漏端夹断（$Q_I(L)=0$）处达到峰值，对应 $v_{DS(\mathrm{sat})} = \dfrac{v_{GS} - V_{T0}}{1+\alpha}$ 及 $i_{D(\mathrm{sat})} = \dfrac{\mu_nC_{ox}W}{2(1+\alpha)L}(v_{GS} - V_{T0})^2$，即沿沟道的体效应变化使饱和电压与饱和电流均减小为原来的 $\dfrac{1}{1+\alpha}$。

## 评分说明

+2：将 $V_T = V_{T0} + \alpha v$ 代入 $Q_I$ 并正确积分得到上式；不要求写出饱和区推论。+1：结果正确，但有轻微符号疏漏（如未标出积分上下限）。0：列式正确，但最终系数出现代数错误（如把 $(1+\alpha)$ 乘在线性项上）。−2（作为事实断言）：漏掉 $\alpha$ 项或写成 $(1-\alpha)$、将 $\alpha$ 乘在 $v_{GS}$ 上，或最终表达式在 $\alpha = 0$ 时不能退化为题给原式。
