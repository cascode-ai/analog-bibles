# 参考答案 - R018

## 参考答案


输出为电学源极，输入为漏极。定义 $\beta=\mu_nC_{ox}(W/L)$、$k=\beta R_1$、$x=V_{in}$、$y=V_{out}$、$u=3\,\mathrm V-y-V_{TH}(y)$、$d=x-y$，其中

$$V_{TH}(y)=0.7\,\mathrm V+
(0.45\,\mathrm{V^{1/2}})\left[\sqrt{0.9\,\mathrm V+y}-\sqrt{0.9\,\mathrm V}\right].$$

采用题给 $\lambda=0.1\,\mathrm{V^{-1}}$：

$$y=\begin{cases}k(ud-d^2/2)(1+\lambda d),&0\le d<u,\\ku^2(1+\lambda d)/2,&d\ge u>0.\end{cases}$$

曲线从原点以斜率 $k(2.3\,\mathrm V)/[1+k(2.3\,\mathrm V)]$ 上升，在 $x_k=3\,\mathrm V-V_{TH}(y_k)$ 平滑转折，饱和段具有小的正斜率。强器件极限为 $\min(x,1.965197\,\mathrm V)$，有限 $k$ 的输出更低。未给电阻与器件尺寸，不能指定唯一数值曲线。

![传输曲线](/q/R018/solution-transfer.zh.svg)

## 评分说明

+2：端子、含题给 λ 的两区负载方程、平滑转折和体效应上界正确。+1：趋势正确但遗漏体效应或有小的边界误差。0：只有形状而无决定方程。−2：断言跟随至 3 V、反相或恒零。有限负载需要正过驱动，不要求转折斜率为零。
