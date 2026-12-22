# 参考答案 - G062

### 直流输出电压

$R\to\infty$ 时，电阻支路开路，$200\,\mu\mathrm A$ 的下拉电流源使 $I_D=200\,\mu\mathrm A$。栅极偏置为 $V_G=3\,\mathrm V$。忽略体效应，由饱和区平方律得到

$$
V_{GS}=V_{t0}+\sqrt{\frac{2I_D}{\mu_nC_{ox}(W/L)}}
=0.700\,\mathrm V+\sqrt{\frac{2(200\,\mu\mathrm A)}{(90\,\mu\mathrm{A/V^2})(10)}}
=1.367\,\mathrm V.
$$

输出取自源极，故 $V_O=V_G-V_{GS}\approx1.63\,\mathrm V$。漏极接 $5\,\mathrm V$，因此 $V_{DS}=5\,\mathrm V-V_O\approx3.37\,\mathrm V>V_{GS}-V_{t0}\approx0.667\,\mathrm V$，符合饱和条件。

### 小信号增益

令 $R_{\mathrm{eff}}$ 为 $R$、下拉电流源的输出电阻和晶体管输出电阻 $r_o$ 的并联等效电阻。忽略体效应，由源极节点的基尔霍夫电流定律得

$$
g_m(v_i-v_o)=\frac{v_o}{R_{\mathrm{eff}}}
\quad\Rightarrow\quad
\frac{v_o}{v_i}=\frac{g_mR_{\mathrm{eff}}}{1+g_mR_{\mathrm{eff}}}.
$$

当 $R\to\infty$、下拉电流源理想且 $\lambda=0$ 时，$R_{\mathrm{eff}}\to\infty$，故 $v_o/v_i=+1$。

## 评分说明

- +2 分：$V_O$ 在 $1.60$–$1.66\,\mathrm V$ 范围内，增益为 1，并说明增益的依据是源极小信号负载电阻为无穷大、按题意忽略体效应且 $\lambda=0$。
- +1 分：增益正确，$V_O$ 有小误差。
- 0 分：仅有一个结果正确，且不满足 +1 分的条件。
- −2 分：将错误结论作为确定结果给出，例如因擅自假设有限负载或计入体效应而声称增益小于 1，使用错误公式求 $V_O$（如 $V_O=3\,\mathrm V-V_t$，漏掉过驱动电压），或将增益写成 $-g_mR$。
