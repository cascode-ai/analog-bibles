# 参考答案 - G064

### 直流输出电压

$V_O \approx 1.48\ \mathrm V$。NMOS 的漏极接 $5\ \mathrm V$ 电源，栅极的直流偏置为 $3\ \mathrm V$，衬底接地。输出取自源极，$R$ 和理想 $200\ \mu\mathrm A$ 电流沉并联在源极与地之间。

令 $\beta=\mu_n C_{ox}(W/L)=900\ \mu\mathrm{A/V^2}$。由源极节点的基尔霍夫电流定律（KCL）和饱和区平方律可得
$$
I_D=200\ \mu\mathrm A+\frac{V_O}{R},\qquad
V_O=3\ \mathrm V-V_t(V_O)-\sqrt{\frac{2I_D}{\beta}},
$$
其中 $V_{SB}=V_O$，故 $V_t(V_O)=V_{t0}+\gamma\bigl(\sqrt{2\phi_f+V_O}-\sqrt{2\phi_f}\bigr)$。取 $R=100\ \mathrm{k\Omega}$，解得 $V_O=1.4826\ \mathrm V$、$I_D=214.83\ \mu\mathrm A$、$V_t=0.82646\ \mathrm V$。饱和区校验为 $V_{DS}=5\ \mathrm V-V_O\approx 3.52\ \mathrm V>V_{GS}-V_t=\sqrt{2I_D/\beta}\approx 0.691\ \mathrm V>0$。

### 小信号增益

理想电流沉的小信号电流为零，且 $\lambda=0$ 时晶体管的输出电导为零。将 $v_{gs}=v_i-v_o$ 和 $v_{bs}=-v_o$ 代入源极节点的 KCL 方程，得到
$$
g_m(v_i-v_o)-g_{mb}v_o=\frac{v_o}{R},\qquad
\frac{v_o}{v_i}=\frac{g_m}{g_m+g_{mb}+1/R}.
$$
在直流工作点，$g_m=\sqrt{2\beta I_D}\approx621.84\ \mu\mathrm S$，$g_{mb}=g_m\gamma/(2\sqrt{2\phi_f+V_O})\approx40.84\ \mu\mathrm S$。因此
$$
\frac{v_o}{v_i}=\frac{621.84\ \mu\mathrm S}{(621.84+40.84+10.00)\ \mu\mathrm S}\approx 0.924.
$$

## 评分说明

- +2 分：$V_O$ 在 $1.45$–$1.51\ \mathrm V$ 范围内，增益在 $0.915$–$0.935$ 范围内，且同时计入体效应和 $R$。
- +1 分：其中一个结果有小误差，或在偏置计算中忽略流过 $R$ 的约 $15\ \mu\mathrm A$ 额外电流（得到 $V_O\approx 1.50\ \mathrm V$），但增益公式正确。
- 0 分：增益公式仅漏掉体效应项（增益约为 $0.98$），或 $V_O$ 正确但增益错误。
- −2 分：将下列任一说法作为确定结论。
  - 增益大于 $1$。
  - $R$ 与源极串联。
  - 将 $g_mR/(1+g_mR)$ 一类的公式说成已计入体效应，且所得增益误差大于 $3\%$。
