$$\overline{V_{n,in}^2}(\omega) = 4kT\left(\frac{\gamma}{g_{m1}} + \frac{1}{g_{m1}^2R_D}\right) + \left(\frac{\omega C_X}{g_{m1}}\right)^2 4kT\left(\frac{\gamma}{g_{m2}} + \frac{1}{g_{m2}^2R_D}\right)$$

（单位为 $\mathrm{V^2/Hz}$，其中 $\omega = 2\pi f$）。

- 取噪声电流参考方向为：$I_{n1}$ 从 X 流向地，$I_{n2}$ 从 out 流向 X，$I_{nR}$ 注入 out。对 X 点列基尔霍夫电流定律（KCL）得 $-g_{m2}V_X + I_{n2} = g_{m1}v_{in} + I_{n1} + sC_XV_X$，因此经 $M_2$ 从输出端流向 X 点的总电流为 $I_2 = -g_{m2}V_X + I_{n2} = \dfrac{g_{m2}(g_{m1}v_{in} + I_{n1}) + sC_XI_{n2}}{g_{m2} + sC_X}$；对输出端列 KCL 得 $v_{out} = -R_DI_2 + R_DI_{nR}$。
- 信号增益：$A_v(s) = -g_{m1}R_D\dfrac{g_{m2}}{g_{m2} + sC_X}$（高频时 $C_X$ 分走了一部分 $M_1$ 的信号电流）。
- 折算到输入端（$v_{n,in} = v_{n,out}/A_v(s)$）：$v_{n,in} = \dfrac{I_{n1}}{g_{m1}} + \dfrac{sC_X}{g_{m1}g_{m2}}I_{n2} - \dfrac{g_{m2} + sC_X}{g_{m1}g_{m2}}I_{nR}$，代入 $s = j\omega$ 并利用各噪声源互不相关即可得上式。
- 低频时（$\omega \ll g_{m2}/C_X$）结果退化为共源级（common-source stage）的噪声表达式，$M_2$ 没有贡献；高频时 $M_2$ 的噪声与 $R_D$ 折算到输入端的附加噪声均按 $\omega^2$ 增长。

## 评分说明

+2：表达式与参考答案等价（$M_1$ 项保持 $4kT\gamma/g_{m1}$ 不变，$M_2$ 项为 $4kT\gamma\omega^2C_X^2/(g_{m1}^2g_{m2})$，$R_D$ 项为 $\dfrac{4kT}{g_{m1}^2R_D}\left(1 + \dfrac{\omega^2C_X^2}{g_{m2}^2}\right)$）；接受使用 $\omega = 2\pi f$ 或以 $\mathrm{V/\sqrt{Hz}}$ 为单位的均方根电压噪声谱密度 $\sqrt{\overline{V_{n,in}^2}}$ 等等价形式。

+1：$M_1$ 项和 $M_2$ 项正确，但漏掉 $R_D$ 项随频率上升的因子 $1 + \omega^2C_X^2/g_{m2}^2$（仍写为平坦的 $4kT/(g_{m1}^2R_D)$）；或 $M_1$ 项和 $R_D$ 项正确，而 $M_2$ 项存在轻微代数疏漏。

0：正确写出低频共源级噪声表达式（或 $M_1$、$M_2$ 项正确但完全漏掉 $R_D$ 噪声），或仅定性说明高频时 $M_2$ 的噪声开始显现且频率相关表达式不完整或有代数错误，且不包含下列 -2 档的原理性错误。

-2（作为事实断言）：声称 $M_2$ 的噪声在所有频率下均可忽略；声称 $C_X$ 会降低输入参考噪声；或用低频增益 $g_{m1}R_D$ 去除整个输出噪声（导致高频下 $M_1$ 折算噪声虚假衰减、$M_2$ 噪声趋于饱和）却当作精确结果给出。
