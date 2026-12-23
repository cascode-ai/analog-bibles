$V_{\text{out}} = -\dfrac{10\,V_{\text{in}}}{V_{\text{ref}}}$（所有电压均以 $\mathrm{V}$ 为单位，且 $V_{\text{ref}} > 0$）：该电路是一个模拟除法器（analog divider），仅在 $V_{\text{ref}} > 0$ 时线性正常工作。

- 在负反馈条件下，理想运放的同相输入端接地，反相输入端为虚地（virtual ground），对该节点列 KCL 得 $V_{\text{in}}/R + Z/R = 0$，即 $Z = -V_{\text{in}}$。
- 乘法器输入为 $X = V_{\text{out}}$、$Y = V_{\text{ref}}$，故 $Z = 0.1\,V_{\text{out}}V_{\text{ref}}$（比例常数为 $0.1\ \mathrm{V}^{-1}$）。联立得 $0.1\,V_{\text{out}}V_{\text{ref}} = -V_{\text{in}}$，从而 $V_{\text{out}} = -10\,V_{\text{in}}/V_{\text{ref}}$。
- 当 $V_{\text{ref}} > 0$ 固定时，直流传输特性 $V_{\text{out}}$–$V_{\text{in}}$ 是一条过原点、斜率为 $-10/V_{\text{ref}}$ 的直线（例如 $V_{\text{ref}} = 10\ \mathrm{V}$ 时斜率为 $-1$，$V_{\text{ref}} = 1\ \mathrm{V}$ 时斜率为 $-10$）。
- 反馈极性与工作范围：乘法器的增量增益为 $\partial Z/\partial V_{\text{out}} = 0.1\,V_{\text{ref}}$，经两个等值电阻 $R$–$R$ 分压后返回到反相输入端的反馈系数为 $f = \partial v_-/\partial V_{\text{out}} = 0.05\,V_{\text{ref}}$（若运放开环增益为 $A_0$，则环路增益为 $T = A_0 f = 0.05\,A_0 V_{\text{ref}}$）。仅当 $V_{\text{ref}} > 0$ 时构成负反馈。当 $V_{\text{ref}} < 0$ 时，乘法器使反馈信号反相，电路变为正反馈，输出锁定在电源限幅值上；当 $V_{\text{ref}} = 0$ 时，$Z \equiv 0$，反馈环路断开（任意 $V_{\text{in}} \ne 0$ 均使输出饱和）；当 $V_{\text{ref}} \to 0^+$ 时，闭环增益幅值无界，输出饱和。在各端口均为典型 $\pm 10\ \mathrm{V}$ 信号范围下，$|V_{\text{out}}| \le 10\ \mathrm{V}$ 要求 $|V_{\text{in}}| \le V_{\text{ref}}$（且 $0 < V_{\text{ref}} \le 10\ \mathrm{V}$）。

## 评分说明

+2：正确给出 $V_{\text{out}} = -10\,V_{\text{in}}/V_{\text{ref}}$，并指出负反馈要求 $V_{\text{ref}} > 0$（或等价说明 $V_{\text{ref}} < 0$ 时电路失效/锁死）。+1：表达式正确但未给出极性条件（例如仅写 $V_{\text{ref}} \ne 0$），或条件表述不够严谨。0：虚地建模正确但最终表达式出现代数失误（例如差一个 10 倍因子），或表达式正确但将负反馈极性判反（误写为 $V_{\text{ref}} < 0$）。−2（将错误结论当作确定结果）：给出 $V_{\text{out}} = +10\,V_{\text{in}}/V_{\text{ref}}$ 或 $-0.1\,V_{\text{in}}V_{\text{ref}}$（把乘法器当作位于前向通路），或将 $X$ 与 $Z$ 对调而把电路误判为乘法器。
