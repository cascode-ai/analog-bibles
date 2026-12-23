# 参考答案 - G311

输出受压摆率（slew rate）限制：近似为三角波，由 $\pm 2\ \mathrm{V/\mu s}$ 的直线斜坡组成，斜坡之间在每个峰值刚过后由一小段正弦曲线连接。其峰值幅度仍 $\approx 10\ \mathrm{V}$（分段线性压摆模型下为 $9.98\ \mathrm{V}$，计入双极差分对完整 $\tanh$ 特性时为 $9.97\ \mathrm{V}$），周期为 $22.2\ \mu\mathrm{s}$，在过零点处输出比输入滞后 $\approx 0.8\ \mu\mathrm{s}$（分段线性模型 $0.76\ \mu\mathrm{s}$，$\tanh$ 模型 $0.81\ \mu\mathrm{s}$）。

- **压摆率与输入斜率：** 正负方向压摆率均为 $SR = I_{EE}/C = 20\ \mu\mathrm{A}/10\ \mathrm{pF} = 2\ \mathrm{V/\mu s}$。输入的最大斜率为 $\omega\hat V = 2\pi \times 45\ \mathrm{kHz} \times 10\ \mathrm{V} = 2.83\ \mathrm{V/\mu s} > SR$，因此在过零点附近输出无法跟随输入（$10\ \mathrm{V}$ 幅值下的全功率带宽只有 $f_p = SR/(2\pi\hat V) = 31.8\ \mathrm{kHz}$）。
- **一个周期的过程：** 从每个峰值起算相位 $\theta$（$V_i = \pm\hat V\cos\theta$，$|dV_i/dt| = \omega\hat V\sin\theta$），输出从峰值刚过后开始跟随正弦信号，直到正弦斜率达到 $2\ \mathrm{V/\mu s}$；这发生在峰值之后 $45^\circ$（$\sin\theta = SR/(\omega\hat V) = 2/2.83 = 0.707$），即 $V_i = \pm 7.07\ \mathrm{V}$ 处，约在峰值后 $2.78\ \mu\mathrm{s}$（$\approx 2.8\ \mu\mathrm{s}$）。之后输出以 $\mp 2\ \mathrm{V/\mu s}$ 线性变化；$17.05\ \mathrm{V}$ 的摆动需要 $8.53\ \mu\mathrm{s}$（$\approx 8.5\ \mu\mathrm{s}$），因此它在相反峰值之后 $0.19\ \mu\mathrm{s}$ 于 $\mp 9.98\ \mathrm{V}$ 处重新与输入相遇（$\tanh$ 模型下为 $\mp 9.97\ \mathrm{V}$），随后在峰后短暂跟随正弦并重复上述过程。
- **半周期构成：** 每半个周期（$11.1\ \mu\mathrm{s}$）由 $8.53\ \mu\mathrm{s}$（$\approx 8.5\ \mu\mathrm{s}$）的线性压摆斜坡和 $2.58\ \mu\mathrm{s}$（$\approx 2.6\ \mu\mathrm{s}$）的峰后正弦跟随组成。所有晶体管均在 $\pm 15\ \mathrm{V}$ 电源内保持放大区工作（不发生电源削波）。

![一个周期内的 Vi（10 V、45 kHz 正弦，虚线）与 Vo（实线，双极差分对 tanh 模型）：Vo 在每个峰值后 45°、±7.07 V 处离开正弦，以 ∓2 V/μs 线性变化，在相反峰值刚过后于 ∓9.97 V 处（分段线性模型为 ∓9.98 V）重新跟随正弦，过零点滞后约 0.81 μs](/q/G311/solution-waveforms.zh.svg)

## 评分说明

+2：正确指出存在压摆受限（所需斜率 $2.83\ \mathrm{V/\mu s}$ 大于可用压摆率 $2\ \mathrm{V/\mu s}$），并画出斜率为 $\pm 2\ \mathrm{V/\mu s}$、顶部圆滑的波形，幅度基本保持 $10\ \mathrm{V}$（或略小于 $10\ \mathrm{V}$，约 $9.97\text{–}9.98\ \mathrm{V}$），同时指出在 $\approx \pm 7.07\ \mathrm{V}$（峰值后 $45^\circ$）处离开正弦或给出等价描述。+1：压摆受限判断与斜坡斜率正确，但将波形画成幅度明显减小的纯三角波，或未识别出峰值后的正弦跟随段。0：识别出压摆受限，但斜率或周期错误。−2（作为事实断言）：声称输出为不失真的 $10\ \mathrm{V}$ 正弦波，或将失真归因于电源轨削波。
