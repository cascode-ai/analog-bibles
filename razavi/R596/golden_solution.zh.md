稳定之后，$M_5$ 的栅极电压基本回到原值。注入的电荷改变的是 $C_1$ 和 $C_2$ 上存储的电压，因此输出共模电平移动 $\Delta V_{out,CM} = -\Delta q/(C_1 + C_2)$（当 $C_1 = C_2 = C$ 时 $= -\Delta q/(2C)$）。对于 NMOS 开关，$\Delta q$ 为负（电子），因此输出共模电平升高 $|\Delta q|/(C_1 + C_2)$。

- 共模环路必须保持 $I_{D5} = I_{D3} + I_{D4}$，而后者由 $V_b$ 固定，因此稳态时 $V_{GS5}$（= $V_X$）不能改变。
- 浮空节点 X 上的电荷守恒：$(C_1 + C_2)(\Delta V_X - \Delta V_{out,CM}) + C_{GS5}\Delta V_X = \Delta q$。考虑环路作用，$\Delta V_{out,CM} = -A_{CM}\Delta V_X$，其中 $A_{CM} \approx g_{m5}(r_{O3} \parallel r_{O4})$ 是从 X 到输出的共模增益。因此 $\Delta V_X = \Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}] \approx 0$，$\Delta V_{out,CM} = -A_{CM}\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}] \approx -\Delta q/(C_1 + C_2)$。
- 从暂态过程看：X 先跳变 $\approx \Delta q/(C_1 + C_2 + C_{GS5})$（假设此时输出尚未移动）。随后环路使两个输出都移动 $-\Delta q/(C_1 + C_2)$，直到 X 恢复。

## 评分说明

+2：正确得出稳定后 $M_5$ 栅极电压变化 $\approx 0$（由共模环路恢复，或给出小残余 $\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}]$，或忽略 $C_{GS5}$ 时的 $\Delta q/[(C_1 + C_2)(1 + A_{CM})]$），并给出输出共模移动 $-\Delta q/(C_1 + C_2)$（或有限增益精确形式 $-A_{CM}\Delta q/[(C_1 + C_2)(1 + A_{CM}) + C_{GS5}]$；即幅值 $|\Delta q|/(C_1 + C_2)$ 且方向正确：与 $\Delta q$ 反号，对 NMOS 开关注入的电子为升高）。+1：输出共模移动 $-\Delta q/(C_1 + C_2)$ 正确，但遗漏栅极电压变化部分或仅将其描述为初始跳变；或两项稳态结论均正确（$\Delta V_X \approx 0$ 且输出共模移动幅值为 $|\Delta q|/(C_1 + C_2)$），仅 $\Delta V_{out,CM}$ 的符号/方向出错。0：所求两项中仅答对一项（例如由共模环路得出 $\Delta V_X \approx 0$ 但未能求出 $\Delta V_{out,CM}$），或仅给出初始栅极跳变 $\Delta q/(C_1 + C_2 + C_{GS5})$ 而未分析环路作用。-2（作为事实断言）：声称 $M_5$ 栅极永久移动 $\Delta q/(C_1 + C_2)$ 而输出共模不变、输出共模移动为 $\Delta q/C_{GS5}$，或声称变化量被环路增益放大。
