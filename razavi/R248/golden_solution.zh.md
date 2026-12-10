# 参考答案 - R248

## 参考答案

取匹配 NMOS $M_1,M_2$（源衬接地，$t_n=0.7\ \mathrm{V}$，$\beta_n=\mu_nC_{ox}(W/L)_n$）与匹配 PMOS $M_3,M_4$（源衬接 $V_{DD}$，$t_p=0.8\ \mathrm{V}$，$\beta_p=\mu_pC_{ox}(W/L)_p$）。两组互连电流镜构成由 $R_1$ 启动的正反馈环路。

- 当 $0\le V_{DD}\le t_n$ 时，$V_X=V_{DD}$，理想截止允许 $V_Y\in[0,V_{DD}]$。
- 当 $t_n<V_{DD}\le t_p$ 时，$V_Y=0$，在 $\lambda=0$ 下 $(V_{DD}-V_X)/R_1=\beta_n(V_X-t_n)^2/2$。
- 当 $V_{DD}>t_p$ 且 $\lambda=0$（一阶基线）时无全饱和解：$M_1$ 在线性区（$0<V_Y<V_X-t_n$），仅当 $V_X-V_Y>t_p$ 时 $M_4$ 进入线性区。记 $[z]_+=\max(z,0)$，则

$$
\frac{\beta_p}{2}(V_{DD}-V_Y-t_p)^2=\beta_n\left[(V_X-t_n)V_Y-\frac{V_Y^2}{2}\right],\qquad
\frac{V_{DD}-V_X}{R_1}=\frac{\beta_n}{2}(V_X-t_n-V_Y)^2+\frac{\beta_p}{2}[V_X-V_Y-t_p]_+^2 .
$$

$\lambda=0$ 下 $R_1$ 很大时，$V_Y\approx V_X-t_n\approx(V_{DD}-t_p)/(1+\sqrt{\beta_n/\beta_p})$。计入表 2.1 沟道长度调制（$\lambda_n=0.1\ \mathrm{V}^{-1}$、$\lambda_p=0.2\ \mathrm{V}^{-1}$）后，$V_Y<V_X$ 同时降低两个镜像因子，高 $V_{DD}$ 下存在四管全饱和解（$V_X-t_n\le V_Y<V_X$）：示例中在 $2.763\ \mathrm{V}$ 以上全饱和，$3\ \mathrm{V}$ 处得 $(V_X,V_Y)\approx(1.519,0.865)\ \mathrm{V}$（对 $\lambda=0$ 的 $(1.607,0.603)\ \mathrm{V}$）。

![两节点电压的电源扫描](/q/R248/solution-voltage-sweep.zh.svg)

## 评分说明

- +2：辨认互连电流镜的正反馈与 $R_1$ 的启动注入电流，涵盖 $0\text{–}0.7\ \mathrm{V}$ 截止段和 $0.7\text{–}0.8\ \mathrm{V}$ 的 PMOS 截止段（$0.7\ \mathrm{V}$ 以下 $V_Y$ 可说明未定或取 $[0,V_{DD}]$ 内任一值），并在 $0.8\ \mathrm{V}$ 以上给出与所选模型一致的导通区分析：采用 $\lambda=0$ 时排除全饱和解、令 $M_1$ 处于线性区（$M_4$ 按适用区域）；采用表 2.1 非零 $\lambda$ 时指出 $V_Y<V_X$ 允许高 $V_{DD}$ 下进入全饱和解，两种均给满分。精确数值可选。
- +1：辨认较大电流的正反馈状态且曲线大致正确，但漏掉低电源区间或在所选模型下误判进入线性区的器件。
- 0：仅指出 $\lambda=0$ 下全饱和的矛盾，但未给曲线。
- -2（断言为事实时）：忽略 $M_3$–$M_4$ 反馈而按 $R_1$ 定电流的普通电流镜作答，在 $0.7\ \mathrm{V}$ 以上取 $V_X=V_Y$，或在 $M_4$ 提供较大电流时令 $V_X=V_{DD}$。
