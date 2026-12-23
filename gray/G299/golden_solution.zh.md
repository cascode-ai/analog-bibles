$R_2 = 100\ \Omega$，$R_1 = 0.1\ \Omega$，$L = 3.18\ \mathrm{mH}$。$|z_o|$ 在 $5\ \mathrm{Hz}$ 以下 $\approx 0.1\ \Omega$（精确为 $r_o/(1+T_0) = 0.0999\ \Omega$），在 $5\ \mathrm{Hz}$ 到 $\approx 5.0\ \mathrm{kHz}$ 之间以 $+20\ \mathrm{dB/dec}$ 上升，在 $\approx 5.0\ \mathrm{kHz}$ 以上趋于平坦，为 $100\ \Omega$。

推导：
- 环路增益（loop gain）$T(s) = \dfrac{T_0}{1 + s/\omega_p}$，其中 $T_0 = a_0 f = 1000$，$\omega_p = 2\pi \times 5\ \mathrm{Hz} = 10\pi\ \mathrm{rad/s} \approx 31.42\ \mathrm{rad/s}$。
- 输出端为并联取样（理想反馈网络，忽略反馈网络负载效应）：$z_o(s) = \dfrac{r_o}{1 + T(s)}$，因此输出导纳为
$Y_o(s) = \dfrac{1 + T(s)}{r_o} = \dfrac{1}{r_o} + \dfrac{T_0}{r_o(1 + s/\omega_p)} = \dfrac{1}{R_2} + \dfrac{1}{R_1 + sL}$，
这恰好是 $R_2$ 与（$R_1$ 串联 $L$）并联，其中
$R_2 = r_o = 100\ \Omega$，$R_1 = r_o/T_0 = 0.1\ \Omega$，$L = r_o/(T_0\,\omega_p) = 100/(1000 \times 10\pi) = 3.183\ \mathrm{mH} \approx 3.18\ \mathrm{mH}$。
- 等价地，$z_o(s) = r_o\dfrac{1 + s/\omega_p}{(1+T_0) + s/\omega_p}$：低频值为 $R_1 \parallel R_2 = r_o/(1+T_0) = 0.0999\ \Omega \approx 0.1\ \Omega$，零点在 $5\ \mathrm{Hz}$，极点在 $(1+T_0) \times 5\ \mathrm{Hz} = 5.005\ \mathrm{kHz} \approx 5.0\ \mathrm{kHz}$。
- $|z_o|$ 随信号频率 $f_\mathrm{s}$ 的数值：$1\ \mathrm{Hz}$：$0.102\ \Omega$；$5\ \mathrm{Hz}$：$0.141\ \Omega$；$50\ \mathrm{Hz}$：$1.00\ \Omega$；$500\ \mathrm{Hz}$：$9.94\ \Omega$；$1\ \mathrm{kHz}$：$19.6\ \Omega$；$5\ \mathrm{kHz}$：$70.7\ \Omega$；$10\ \mathrm{kHz}$：$89.4\ \Omega$；$100\ \mathrm{kHz}$：$99.9\ \Omega$。由于环路增益随频率下降，输出在 $5\ \mathrm{Hz}$ 到 $5\ \mathrm{kHz}$ 之间呈感性（inductive）。

## 评分说明

+2：给出清晰的导纳（或阻抗）推导以证明 $R_2 \parallel (R_1 + sL)$ 等效形式，元件值 $R_2 = 100\ \Omega$、$R_1 = 0.1\ \Omega$（按 $R_1 \approx R_1 \parallel R_2$ 近似得 $0.0999\ \Omega$ 亦可）、$L \approx 3.18\ \mathrm{mH}$（$\pm 5\%$，即 $3.02\text{--}3.34\ \mathrm{mH}$，涵盖 $3.2\ \mathrm{mH}$），并在 $1\ \mathrm{Hz}$ 至 $100\ \mathrm{kHz}$ 对数坐标上画出曲线草图，体现约 $0.1\ \Omega$ 的低频平台、自 $5\ \mathrm{Hz}$ 起的 $+20\ \mathrm{dB/dec}$ 上升斜率以及约 $5.0\ \mathrm{kHz}$ 以上的 $100\ \Omega$ 高频平台。+1：元件值正确但存在单一轻微遗漏或不够严谨之处：等效电路的证明步骤过于简略或缺失、草图折点或频率范围略有偏差，或证明与元件值均完整正确但遗漏草图。0：正确使用并联取样关系 $z_o = r_o/(1+T)$ 且完成部分要求，例如因算术或 $2\pi$ 单位换算失误导致元件值出错（如 $L = r_o/(T_0 f_p) = 20\ \mathrm{mH}$），或仅答对元件值但等效证明与草图均缺失或错误。−2（作为确定结论给出）：将输出阻抗误乘（而非除以）$(1+T)$、电感表达式遗漏 $1/T_0$ 因子（如 $L = r_o/\omega_p \approx 3.18\ \mathrm{H}$），或得出容性输出阻抗（幅值随频率下降）。
