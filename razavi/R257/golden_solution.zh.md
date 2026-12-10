# 参考答案 - R257

## 参考答案

取匹配 NMOS $M_1,M_2$（源衬接地，$V_{THn}=0.7\ \mathrm{V}$，$\beta_n=\mu_nC_{ox}(W/L)_n$）与匹配 PMOS $M_3,M_4$（源衬接 $V_{DD}=3\ \mathrm{V}$，$|V_{THp}|=0.8\ \mathrm{V}$，$\beta_p=\mu_pC_{ox}(W/L)_p$），$I_{REF}\ge0$，$d=V_X-V_Y$。在电源轨允许范围（至 $V_X=V_{DD}$）内，$V_X$ 上升、$V_Y$ 下降。

- 计入表 2.1 的 $\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$ 时，全饱和环路增益为 $G(V_X,V_Y)=\frac{1+\lambda_n V_Y}{1+\lambda_n V_X}\cdot\frac{1+\lambda_p(V_{DD}-V_X)}{1+\lambda_p(V_{DD}-V_Y)}$。在 $I_{REF}=0$ 时，除全截止外存在唯一稳定的全饱和自偏置点 $V_X=V_Y$（$G=1$；示例为 $1.254\ \mathrm{V}$、$0.463\ \mathrm{mA}$）。小正 $I_{REF}$ 下保持全饱和（$V_X>V_Y$、$G<1$），直至 $d=0.7\ \mathrm{V}$ 时 $M_1$ 进线性区（$0.1656\ \mathrm{mA}$），$d=0.8\ \mathrm{V}$ 时 $M_4$ 进线性区（$0.2214\ \mathrm{mA}$）。
- 在理想 $\lambda=0$ 极限下，$G\equiv1$ 使 $I_{REF}=0$ 简并至右极限 $V_Y(0^+)=2.2\ \mathrm{V}/(1+\sqrt{\beta_n/\beta_p})$、$V_X(0^+)=V_Y(0^+)+0.7\ \mathrm{V}$。任意 $I_{REF}>0$ 立即使 $M_1$ 在线性区（$M_4$ 饱和期间 $d=0.7\ \mathrm{V}+\sqrt{2I_{REF}/\beta_n}$），$M_4$ 于 $I_{REF}=\beta_n(0.1\ \mathrm{V})^2/2$（$0.0134\ \mathrm{mA}$）进入线性区。
- 若尺寸比 $k=[(W/L)_1/(W/L)_2]\cdot[(W/L)_4/(W/L)_3]\ne1$，即使 $\lambda=0$，$k<1$ 也从零电流起全饱和放大（$I_{D2}=I_{REF}/(1-k)$），而 $k>1$ 在 $I_{REF}=0$ 即锁入线性区。

![电源轨范围内的两节点电压及低电流放大图](/q/R257/solution-voltages.zh.svg)

## 评分说明

- +2：正确识别正反馈电流镜环路（$I_{D2}=I_{REF}+|I_{D4}|$、$I_{D1}=|I_{D3}|$），在 $I_{REF}>0$ 范围内画出 $V_X$ 上升、$V_Y$ 下降，并在以下任一模型下分析自洽均给满分：(a) 表 2.1 非零 $\lambda$ 模型（指出 $I_{REF}=0$ 存在唯一全饱和自偏置点 $V_X=V_Y$，正 $I_{REF}$ 先经全饱和区再依次在 $d=0.7\ \mathrm{V}$、$0.8\ \mathrm{V}$ 使 $M_1$、$M_4$ 进入线性区）；(b) 理想 $\lambda=0$ 模型（解释正电流下无法全饱和，指出 $I_{REF}>0$ 时 $M_1$ 在线性区且 $d>0.7\ \mathrm{V}$，$M_4$ 在 $d=0.8\ \mathrm{V}$ 进入线性区）。补充 $k\ne1$ 或 $\lambda=0$ 零电流多解更佳。
- +1：识别正反馈环路与线性区钳位机理，但在所选模型下遗漏或误述曲线趋势或工作区转换。
- 0：仅指出 $\lambda=0$ 下的全饱和矛盾，未描述或画出节点电压曲线。
- -2（当作确定结论时）：忽略 $M_3$–$M_4$ 反馈而按普通电流镜给出 $V_X=V_{GS}(I_{REF})$，或声称在整个正 $I_{REF}$ 扫描范围内恒有 $V_X=V_Y$。
