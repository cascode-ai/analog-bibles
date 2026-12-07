# 参考答案 - R020

## 参考答案


体端由 $x=V_{in}$ 驱动，$y=V_{out}=V_{GS}=3\,\mathrm V-V_S$。令 $\beta=\mu_nC_{ox}(W/L)$、$C=2I_1/\beta$、$b=3\,\mathrm V-y-x$，取 $\lambda=0.1\,\mathrm{V^{-1}}$。未正偏且满足顺从条件的支路为

$$[y-V_{TH}(b)]^2(1+\lambda y)=C,\quad y>V_{TH}(b),\quad b\ge0,$$

其中 $V_{TH}(b)=0.7\,\mathrm V+\gamma[\sqrt{0.9\,\mathrm V+b}-\sqrt{0.9\,\mathrm V}]$、$\gamma=0.45\,\mathrm{V^{1/2}}$。实际过驱动不恒定。令 $u=y-V_{TH}$、$\eta=dV_{TH}/db$，则

$$\frac{dy}{dx}=-\frac{\eta}{1+\eta+\lambda u/[2(1+\lambda y)]}.$$

零体偏点满足 $(y_0-0.7\,\mathrm V)^2(1+\lambda y_0)=C$、$x_0=3\,\mathrm V-y_0$。$C=0.04\,\mathrm{V^2}$ 时，$(x_0,y_0)=(2.10836,0.89164)\,\mathrm V$。输出下降，斜率绝对值增大。超过可达零偏点后需要源体结模型；漏体结始终未正偏。

![传输曲线](/q/R020/solution-r020.zh.svg)

## 评分说明

+2：差分输出、体端输入、含题给 λ 的电流平衡、下降支路、零偏条件及顺从和结模型限制正确。+1：趋势正确但缺少一项限制或斜率细节。0：只有机制或局部斜率错误。−2：声称未正偏输出恒定或上升，或将输入当栅压。
