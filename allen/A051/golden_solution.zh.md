从饱和点开始计量沟道长度调制：
$$i_D = \frac{K'W}{2L}(v_{GS}-V_T)^2\left[1+\lambda\left(v_{DS}-v_{DS}(\text{sat})\right)\right],\qquad 0 < v_{GS}-V_T = v_{DS}(\text{sat}) \le v_{DS}.$$

- 在 $v_{DS} = v_{DS}(\text{sat})$ 处，非饱和区方程给出 $K'\frac{W}{L}\left[(v_{GS}-V_T) - \frac{v_{GS}-V_T}{2}\right](v_{GS}-V_T) = \frac{K'W}{2L}(v_{GS}-V_T)^2$。
- 原饱和区方程给出的是该值乘以 $(1 + \lambda v_{DS}(\text{sat}))$，即相对跳变了 $\lambda v_{DS}(\text{sat})$（例如 $\lambda = 0.04\ \mathrm{V^{-1}}$、$v_{DS}(\text{sat}) = 1\ \mathrm{V}$ 时为 4%）。
- 采用修改后的因子，方括号在 $v_{DS}(\text{sat})$ 处等于 $1$，两个方程在此衔接；在其上方，电流仍以斜率 $\lambda\frac{K'W}{2L}(v_{GS}-V_T)^2$ 上升。（这里仅使电流连续：$\partial i_D/\partial v_{DS}$ 仍不连续，非饱和区一侧为 $0$，饱和区一侧为 $\lambda\,i_D\big|_{v_{DS}(\text{sat})} = \lambda\frac{K'W}{2L}(v_{GS}-V_T)^2$。）
- 另一种可行的修正是除以转折点处的因子进行归一化：$i_D = \frac{K'W}{2L}(v_{GS}-V_T)^2\frac{1+\lambda v_{DS}}{1+\lambda v_{DS}(\text{sat})}$，它同样在 $v_{DS}(\text{sat})$ 处衔接，但饱和区斜率 $\partial i_D/\partial v_{DS}$ 会缩放为原来的 $1/(1+\lambda v_{DS}(\text{sat}))$。

## 评分说明

+2：给出在 $v_{DS} = v_{GS} - V_T$ 处等于 $\frac{K'W}{2L}(v_{GS}-V_T)^2$ 且在其上方保留沟道长度调制递增特性的修正饱和区方程，例如 $[1+\lambda(v_{DS}-v_{DS}(\text{sat}))]$ 或归一化形式 $(1+\lambda v_{DS})/(1+\lambda v_{DS}(\text{sat}))$，并在转折点处完成衔接校验。+1：改为将非饱和区方程乘以 $(1+\lambda v_{DS})$ 以使两式一致（常见仿真器做法，但修改的是另一方程而非题目要求的饱和区方程）；或给出了正确的修正饱和区方程但未在转折点处检验。0：正确指出了失配因子 $(1+\lambda v_{DS}(\text{sat}))$，但未给出有效的修改方案。−2（作为确定结论给出）：以令 $\lambda = 0$ 或删除沟道长度调制项作为“修正”，给出的方程在 $v_{DS}(\text{sat})$ 处仍不衔接，或将式中所有 $v_{DS}$ 均替换为 $v_{DS}(\text{sat})$。
