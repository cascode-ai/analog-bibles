输出端为电学源极，输入端为漏极。曲线从原点上升，在题给非零 λ 下，饱和段仍以较小正斜率上升。

$$V_{GS}=2\,\mathrm{V}-V_{out},\qquad V_{DS}=V_{in}-V_{out},\qquad V_{SB}=V_{out}.$$

$$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{out}}-\sqrt{2|\phi_F|}\right).$$

$$x=V_{in},\quad y=V_{out},\quad d=x-y,\quad u=2\,\mathrm V-y-V_{TH}(y),\quad F=1+\lambda d,$$
$$\lambda=0.1\,\mathrm{V}^{-1},\quad k=\beta R_1,\quad\beta=\mu_nC_{ox}W/L,\quad
y=\begin{cases}k(ud-d^2/2)F,&0\le d<u,\\ku^2F/2,&d\ge u>0.\end{cases}$$

低输入为线性区，条件为 $x<2\,\mathrm V-V_{TH}(y)$；近似跟随另需强器件或轻负载条件。转折由负载方程与 $d=u$ 联立：

$$y_k=\frac{k}{2}u_k^2(1+\lambda u_k),\quad
u_k=2\,\mathrm V-y_k-V_{TH}(y_k),\quad x_k=2\,\mathrm V-V_{TH}(y_k).$$

饱和支路由 $y=ku^2[1+\lambda(x-y)]/2$ 求得，仍上升；转折输入在 1.0918–1.3 V 之间。输出低于上界 1.091815 V，该界解 $2\,\mathrm V-y=V_{TH}(y)$。$k$ 未给，因此无唯一曲线。

![随输入电压变化的传输曲线](/q/R017/solution-transfer.zh.svg)

## 评分说明

+2：输出为电学源极，含体效应与题给 λ 的负载方程、转折及连续正斜率正确，饱和段上升且上界约 1.092 V。不要求初始斜率接近 1 或输出接近上界。水平平台只适用于明确的 λ=0 近似。

+1：主要模型正确，体效应或边界略有遗漏。

0：只有先升后平形状而无负载依据或上界。

−2：断言反相、全程为零、无界跟随或输出为 2 V。端偏压与对称沟道模型自洽时不因源漏命名扣分。
