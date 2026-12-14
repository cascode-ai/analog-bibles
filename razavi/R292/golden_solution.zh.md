只计 $g_m$ 与 $C_{GS}$ 的小信号模型给出 $L\simeq159$ nH。将输入源置零后，栅极经 $R_S$ 接地，从源极看进去有

$$
Z_{out}=\frac{1+sR_SC_{GS}}{g_m+sC_{GS}},\qquad
L=\frac{C_{GS}}{g_m}\left(R_S-\frac1{g_m}\right).
$$

代入 $g_m=\sqrt{2\mu_n C_{ox}(W/L)I_D}\simeq5.18$ mS、$C_{GS}=\tfrac23WLC_{ox}+WC_{GSO}\simeq84$ fF，得 159 nH，其中按对称交叠取 $C_{GSO}\simeq C_{GDO}$。若只用 64 fF 的本征电容，则得 121 nH。159 nH 是 $Z_{out}(s)$ 在低频处对 $s$ 的斜率，也是配图串并联等效网络中的电感值。

## 评分说明

+2：在 $g_{mb}=0$ 下用正确的 $Z_{out}=(1+R_SC_{GS}s)/(g_m+C_{GS}s)$ 模型求得约 159 nH（±5%，即 151–167 nH）。可用 $1/g_m+(R_S-1/g_m)\parallel sL$ 和 $L=C_{GS}(R_S-1/g_m)/g_m$、低频展开 $Z\approx1/g_m+sL$、精确并联式 $R_S\parallel(R_x+sL)$ 及其 $L=R_S^2C_{GS}/(g_mR_S-1)\approx165$ nH，或近似式 $L\approx R_SC_{GS}/g_m\approx162$ nH。以下自洽解法也得 +2：明确说明 $C_{GS}$ 不含交叠得约 121 nH（±5%）；计入 $r_O$ 得约 153 nH（±5%）；或利用题表 `GAMMA`、`PHI` 并明确声明直流 $V_{SB}$ 假设而计入体效应 $g_{mb}$（例如取 $V_{SB}=0$ 得 $g_{mb}\approx1.23$ mS，由精确低频/串并联式 $C_{GS}(g_mR_S-1)/(g_m+g_{mb})^2$ 得约 104 nH，或由教材 $g_m+g_{mb}$ 替换近似得约 129–131 nH，在所声明模型的 ±5% 内）。+1：模型与公式正确，但算术偏差超过 ±5%。0：$Z_{out}$ 正确但未求电感，或饱和区误取完整的 $WLC_{ox}$ 再加交叠（约 220 nH）。−2（将错误结论断言为正确）：使用 $L=R_SC_{GS}$ 或 $C_{GS}/g_m^2$、称输出阻抗呈容性，或用错公式算得 $g_m$。
