# 参考答案 - R263

采用衬底接地、$\lambda\approx0$ 的平方律模型。令 $\beta=\mu_n C_{\rm ox}(W/L)$，$V_T(S)=0.7\,\mathrm V+\gamma(\sqrt{\Phi+S}-\sqrt{\Phi})$，其中 $\Phi=0.9\,\mathrm V$、$\gamma=0.45\,\mathrm{V}^{1/2}$。

- 二极管连接的 $M_2$ 源极接地，流过 $I_{\rm REF}$，所以 $V_X=0.7\,\mathrm V+\sqrt{2I_{\rm REF}/\beta}$ 恒定。
- $M_1$ 的源极 $S$ 从零起按 $C_1\,dS/dt=I_{D1}$ 充电，且 $V_Y=V_{DD}-R_1I_{D1}$。过驱动电压 $u=V_X-S-V_T(S)$ 随之减小。电源电压余量充足时，$S$ 趋向满足 $S+V_T(S)=V_X$ 的电平，$I_{D1}\to0$，$V_Y\to V_{DD}$。
- 若 $V_{DD}-R_1I_{\rm REF}\ge V_X-V_T(0)$，则 $M_1$ 初始饱和，$V_Y(0^+)=V_{DD}-R_1I_{\rm REF}$。此后 $V_Y$ 上升而 $V_X-V_T(S)$ 不升，故持续饱和。否则在线性区取满足 $S\le V_Y<V_X-V_T(S)$ 的负载线解 $(V_{DD}-V_Y)/R_1=\beta[u(V_Y-S)-(V_Y-S)^2/2]$。
- 在饱和拖尾中，$V_{DD}-V_Y$ 按 $1/t^2$ 衰减。若再忽略体效应，且初始饱和，则 $I_{D1}=I_{\rm REF}/(1+t/\tau)^2$，其中 $\tau=2C_1/\sqrt{2\beta I_{\rm REF}}$。

![Vₓ 与 Vᵧ 随时间变化的曲线](/q/R263/solution-waveforms.zh.svg)

## 评分说明

- +2：画出恒定的 $V_X$ 和从适用初值回升至 $V_{DD}$ 的 $V_Y$，说明源极电容充电使电流减小。精确的时间表达式可选。
- +1：趋势正确，但缺少初值或将平方律拖尾写成指数衰减。
- 0：$V_Y$ 正确，但认为 $V_X$ 变化。
- −2：把 $V_Y$ 画成下降或停留在带负载的初值，或认为源极充电达到 $V_X$。
