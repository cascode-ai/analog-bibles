# 参考答案 - G072

采用 BJT 小信号模型，其中 $i_c=g_m v_{be}=\beta_0 i_b$、$i_e=(\beta_0+1)i_b$，且 $r_\pi=\beta_0/g_m$。电源端为交流地，理想电流源 $I_{EE}$ 在小信号电路中开路。

### 差模

两端输入分别为 $v_{id}/2$ 和 $-v_{id}/2$。由对称性，$R_L$ 和 $R_E$ 的中点为交流地，故半边电路的集电极负载为 $R_C\parallel(R_L/2)$，发射极电阻为 $R_E/2$。取 $i_b$ 为左管的基极电流，则
$$
v_{i1}=i_b\left[r_\pi+(\beta_0+1)\frac{R_E}{2}\right],
\qquad
v_{o1}=-\beta_0i_b\left(R_C\parallel\frac{R_L}{2}\right).
$$
由 $v_{od}=2v_{o1}$ 和 $v_{id}=2v_{i1}$，得
$$
A_{dm}=-\frac{g_m\left(R_C\parallel\frac{R_L}{2}\right)}
{1+g_m\frac{R_E}{2}\left(1+\frac{1}{\beta_0}\right)},
\qquad
R_{id}=2r_\pi+(\beta_0+1)R_E.
$$
当 $\beta_0\gg 1$ 时，$A_{dm}\approx-\dfrac{R_C\parallel(R_L/2)}{1/g_m+R_E/2}$。

### 共模

两端输入均为 $v_{ic}$。两个跨接电阻各自两端等电位，均无信号电流。电流源开路，由发射极的电流定律得 $i_e=(\beta_0+1)i_b=0$。因此 $i_b=i_c=0$，且 $v_{oc}=0$，故
$$
A_{cm}=0,\qquad R_{ic}=\infty.
$$

## 评分说明

- +2 分：四个结果均正确，并给出半边电路分析。$A_{dm}$ 应采用 $R_C\parallel(R_L/2)$ 和 $R_E/2$，允许省略因子 $1+1/\beta_0$；其余结果为 $A_{cm}=0$、$R_{id}=2r_\pi+(\beta_0+1)R_E$ 和 $R_{ic}=\infty$。
- +1 分：有一处小失误，例如在 $R_{id}$ 中用 $\beta_0$ 代替 $\beta_0+1$，或在一处漏写一个因子。
- 0 分：约一半正确，例如 $A_{dm}$ 和 $R_{id}$ 正确，但无依据地将 $A_{cm}$ 写为 $-R_C/R_E$ 一类的有限值。
- −2 分：明确断言差模半边电路使用全值 $R_L$ 或 $R_E$，共模半边电路包含 $R_L$ 或 $R_E$，或 $A_{dm}$ 与 $R_E$ 无关。
