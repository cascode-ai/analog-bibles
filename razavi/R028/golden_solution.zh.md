# 参考答案 - R028

## 参考答案


MOS 源体及两个电容下极板均接地。理想电容、忽略栅漏电且电流源满足顺从时：

$$V_G=3\,\mathrm V+\frac{I_1t}{C_2},\quad V_X(0)=1\,\mathrm V,\quad
I_X=I_1+I_D=-C_1\dot V_X.$$

定义 $\beta=\mu_nC_{ox}(W/L)$，采用 $\lambda=0.1\,\mathrm{V^{-1}}$。NMOS 从线性区开始，并在 $V_X\ge0$ 内始终保持线性区：

$$I_D=\beta[(V_G-0.7\,\mathrm V)V_X-V_X^2/2](1+\lambda V_X).$$

$V_X$ 立即下降，且 $I_X(0)=I_1+(1.98\,\mathrm{V^2})\beta$。$V_X$ 首次降到零时，沟道电流为零，$I_X=I_1$。此前 $I_X$ 的形状取决于栅压升高和漏压降低的共同作用。

示例取 $I_1=0.1\,\mathrm{mA}$、$\beta=1\,\mathrm{mA/V^2}$、$C_1=C_2=1\,\mathrm{pF}$，电流从 $2.08\,\mathrm{mA}$ 降至 $t_0\approx1.403\,\mathrm{ns}$ 时的 $0.10\,\mathrm{mA}$。$t_0$ 之后的波形需要结模型和电流源的顺从特性才能确定。

![电压波形](/q/R028/solution-voltage.zh.svg)

![总支路电流](/q/R028/solution-current.zh.svg)

![同一电流在过零附近的放大图](/q/R028/solution-current-tail.zh.svg)

## 评分说明

- +2 分。两条曲线与所选参数一致，正确给出从 3 V 开始的栅压斜坡、总电流 $I_1+I_D$、初始线性区和模型适用范围。接受与所选参数相符的不同电流形状。
- +1 分。机制正确，缺一项条件。
- 0 分。KCL 不完整或初始工作区错误。
- −2 分。把电路视为浮置、画出晶体管延迟导通，或给出无条件的负压钳位。
