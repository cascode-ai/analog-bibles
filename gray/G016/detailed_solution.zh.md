# 详细步骤 - G016

均匀掺杂基区中的厄利效应（Early effect）来自基区宽度调制（base-width modulation）：$|V_{CE}|$ 增大使集电结耗尽区展宽、中性基区变窄，少数载流子浓度梯度增大。对 $pnp$ 管取幅值 $|I_C|$ 和 $|V_{CE}|$，在 $V_{BE}$ 固定时求两者的局部导数，得到输出电导。

### 第 1 步 — 电流与基区宽度的关系

在均匀基区的正向放大条件下，过剩空穴浓度从中性基区发射侧的 $\Delta p_E$ 近似线性下降，在集电侧接近零。扩散电流为

$$
|I_C|\approx qAD_p\frac{\Delta p_E}{W_B}\ \propto\ \frac1{W_B}.
$$

其中 $q$ 是元电荷，$A$ 是结面积，$D_p$ 是空穴扩散系数。$V_{BE}$ 固定时，$\Delta p_E$ 固定，只有 $W_B$ 随 $V_{CE}$ 变化，故

$$
\frac{\partial|I_C|}{\partial|V_{CE}|}=-\frac{|I_C|}{W_B}\frac{dW_B}{d|V_{CE}|}=\frac{|I_C|}{V_A},\qquad
V_A=\frac{W_B}{\left|dW_B/dV_{CE}\right|}.
$$

取 0.11 µm/V 为基区一侧耗尽层边缘的推进速率。$|V_{CE}|$ 增大时，$W_B$ 按此速率缩小。若题给速率指耗尽层总宽度，则还需知道基区一侧占多少。

### 第 2 步 — 厄利电压与输出电阻

$$
V_A=\frac{10\ \mu\mathrm m}{0.11\ \mu\mathrm m/\mathrm V}=90.9\ \mathrm V,\qquad
r_o=\frac{V_A}{|I_C|}=\frac{90.9\ \mathrm V}{0.5\ \mathrm{mA}}=182\ \mathrm{k\Omega}.
$$

计算中把题给的变化率视为偏置点附近的常数，它确定了该点的小信号 $r_o$。

结果：$r_o\approx182$ kΩ，$V_A\approx91$ V。
