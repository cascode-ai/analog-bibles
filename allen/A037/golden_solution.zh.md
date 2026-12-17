# 标准答案 - A037

## 参考答案

将 n 阱两端自举短接至扩散电阻 $R_1$ 两端，在一阶近似下基本上消除了扩散电阻 $R_1$ 自身由耗尽层调制引起的电压依赖性（沿 $R_1$ 各处结反偏 $V_R(x) \approx 0\ \mathrm{V}$），代价是并联了 $R_{\text{n-well}}$（使总阻值降低并引入 n 阱自身由衬底结导致的电压系数）以及增加了阱对衬底的寄生电容。

- n 阱接固定 $5\ \mathrm{V}$ 时：由 $R_{1,\text{nom}} = R_2 = 10\ \mathrm{k\Omega}$ 和 $v_{in} = 2.5\ \mathrm{V}$ 得 $v_{out} \approx 1.25\ \mathrm{V}$，$\mathrm{p}^+$/n 阱结反偏 $V_R(x) = 5\ \mathrm{V} - v_{p^+}(x) \approx 2.5\text{–}3.75\ \mathrm{V}$ 随 $v_{in}$、$v_{out}$ 变化，调制耗尽层宽度与 $R_1$ 阻值。
- 图 P2.4-7 自举连接：Metal 1 将 n 阱两端与 $\mathrm{p}^+$ 条两端分别短接，两条均匀电阻通路电势同步线性下降（$v_{\text{well}}(x) \approx v_{p^+}(x)$，$V_R(x) \approx 0\ \mathrm{V}$ 且不导通），一阶上消除了 $R_1$ 自身的耗尽层调制电压系数。
- 分压输出：$v_{out} = v_{in}\dfrac{R_2}{(R_1 \parallel R_{\text{n-well}}) + R_2}$；因 $R_1 \parallel R_{\text{n-well}} < 10\ \mathrm{k\Omega}$，未重调尺寸时 $v_{out}$ 略高于 $1.25\ \mathrm{V}$。一阶近似下 $R_1$ 自身不再随电压变化，在并联 n 阱残余非线性可忽略的范围内 $v_{out}$ 与 $v_{in}$ 呈线性关系。
- 二阶折中与并联净电压系数：$R_{\text{n-well}}$ 与接地 $\mathrm{p}^-$ 衬底形成反偏结，使并联组合 $R_{\text{eq}} = R_1 \parallel R_{\text{n-well}}$ 具有等效电压系数 $K_{\text{eq}} = \dfrac{1}{R_{\text{eq}}}\dfrac{dR_{\text{eq}}}{dV} \approx \dfrac{R_1}{R_1 + R_{\text{n-well}}} K_{\text{n-well}}$。仅当 $R_{\text{n-well}}/R_1 > K_{\text{n-well}}/K_1 - 1$ 时整体电压依赖性才会小于原 $K_1$（且仅当 $R_{\text{n-well}}/R_1 \gg K_{\text{n-well}}/K_1 - 1$ 时残余非线性远小于 $K_1$）；在典型 CMOS 工艺中 $K_{\text{n-well}}$（约 $5000\text{–}10000\ \mathrm{ppm/V}$）为 $K_1 = 200\ \mathrm{ppm/V}$ 的 $25\text{–}50$ 倍，而考虑阱包围宽度 $W_{\text{well}} > W_{p^+}$ 后 $R_{\text{n-well}}/R_1$ 常仅约 $3\text{–}10$，故并联净电压系数 $K_{\text{eq}}$ 未必更小，甚至可能超过 $200\ \mathrm{ppm/V}$。此外，阱-衬底结电容直接加载在信号通路上。

## 评分说明

+2：指出由于 n 阱电位跟随电阻电位（电阻-阱结偏压接近零且与信号无关，不再发生耗尽层宽度调制），扩散电阻 $R_1$ 自身的电压依赖性在一阶上被消除或大幅减小，并至少指出并联 n 阱带来的一项后果（等效阻值降低、n 阱与衬底结引入的自身电压系数，或附加寄生电容）。若作答正确阐明了自举消除 $R_1$ 自身电压依赖性的机制，并结合并联灵敏度关系 $K_{\text{eq}} \approx [R_1/(R_1 + R_{\text{n-well}})] K_{\text{n-well}}$ 指出在典型 CMOS 参数下整体并联组合的电压依赖性仍可能显著甚至恶化，同样给满分。+1：自举消除电压系数的论证正确但未提及并联 n 阱的影响，或列出了影响但物理机制阐述简略。0：仅讨论并联电阻变小（总阻值降低、$v_{out}$ 改变）而未回答对电压系数的影响。−2（作为事实断言）：声称扩散电阻 $R_1$ 自身的耗尽层调制电压依赖性反而增大（未认识到自举抵消作用）、声称 $\mathrm{p}^+$/n 阱结发生正偏导通，或声称 n 阱处于浮空状态。
