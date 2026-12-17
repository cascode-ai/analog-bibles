# 详细步骤 - R326

**思路：** 由于 $N$ 个相同的一阶增益级互不影响（无级间耦合改变极点），级联后的总传递函数等于单级传递函数的 $N$ 次幂。写出 $s = j\omega$ 处的总幅频响应 $|H(j\omega)|$，令其等于直流增益幅值 $|H(0)|$ 的 $1/\sqrt{2}$，代数解出 $\omega_{-3\mathrm{dB}}$。

### 第 1 步 — 级联电路的总传递函数与幅频响应

单级传递函数为 $H_1(s) = A_0/(1 + s/\omega_p)$（$\omega_p > 0$）。对于 $N$ 个互不影响的相同级联级，总传递函数为

$$H(s) = \underbrace{H_1(s)\,H_1(s)\cdots H_1(s)}_{N\ \text{级}} = \frac{A_0^N}{\left(1 + s/\omega_p\right)^N},$$

其直流增益幅值为 $|H(0)| = |A_0|^N$，并在 $s = -\omega_p$ 处具有 $N$ 重极点。令 $s = j\omega$（$\omega \ge 0$），则

$$|H_1(j\omega)| = \frac{|A_0|}{\left|1 + j\omega/\omega_p\right|} = \frac{|A_0|}{\sqrt{1 + (\omega/\omega_p)^2}} , \qquad |H(j\omega)| = |H_1(j\omega)|^N = \frac{|A_0|^N}{\left[1 + (\omega/\omega_p)^2\right]^{N/2}} .$$

### 第 2 步 — 由 $-3\ \mathrm{dB}$ 条件求解带宽

在 $-3\ \mathrm{dB}$ 带宽频率 $\omega_{-3\mathrm{dB}}$ 处，总电压增益幅值下降至直流幅值的 $1/\sqrt{2}$（$20\log_{10}(1/\sqrt{2}) \approx -3.01\ \mathrm{dB}$）：

$$|H(j\omega_{-3\mathrm{dB}})| = \frac{|A_0|^N}{\sqrt{2}}
\quad\Longrightarrow\quad
\frac{|A_0|^N}{\left[1 + (\omega_{-3\mathrm{dB}}/\omega_p)^2\right]^{N/2}} = \frac{|A_0|^N}{\sqrt{2}}.$$

约去 $|A_0|^N \neq 0$ 并对两边取倒数：

$$\left[1 + \left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2\right]^{N/2} = \sqrt{2} = 2^{1/2}.$$

对均为正数的等式两边同取 $2/N$ 次幂：

$$1 + \left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2 = \left(2^{1/2}\right)^{2/N} = 2^{1/N} = \sqrt[N]{2},$$

$$\left(\frac{\omega_{-3\mathrm{dB}}}{\omega_p}\right)^2 = \sqrt[N]{2} - 1 .$$

对任意有限正整数 $N$ 均有 $\sqrt[N]{2} > 1$，取物理正频率根即得

$$\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p ,$$

证毕。

### 第 3 步 — 极限检验与带宽缩减规律

| $N$ | $\sqrt[N]{2}$ | $\omega_{-3\mathrm{dB}}/\omega_p$ |
|---|---|---|
| 1 | 2.000 | 1.000 |
| 2 | 1.414 | 0.644 |
| 3 | 1.260 | 0.510 |
| 4 | 1.189 | 0.435 |
| 5 | 1.149 | 0.386 |
| 10 | 1.072 | 0.268 |

- 单级检验（$N = 1$）：$\omega_{-3\mathrm{dB}} = \sqrt{2 - 1}\,\omega_p = \omega_p$，与单极点系统一致。
- 大 $N$ 渐近规律（$N \gg 1$）：由 $\sqrt[N]{2} = e^{(\ln 2)/N} \approx 1 + (\ln 2)/N$ 得

$$\omega_{-3\mathrm{dB}} \approx \omega_p\sqrt{\frac{\ln 2}{N}} \approx \frac{0.833\,\omega_p}{\sqrt{N}},$$

在 $N = 10$ 时给出 $0.263\,\omega_p$（与精确值 $0.268\,\omega_p$ 十分接近）。在总 $-3\ \mathrm{dB}$ 点处每级仅衰减 $(3/N)\ \mathrm{dB}$；由于低频附近单级幅方分母按 $1 + (\omega/\omega_p)^2$ 呈二次方增长，总带宽按 $1/\sqrt{N}$ 而非 $1/N$ 缩减。

### 第 4 步 — 物理补充说明

- “互不影响”的含义：$H(s) = H_1^N(s)$ 要求后一级不对前一级产生负载效应，或固定的级间电容负载已预先折算进单级极点 $\omega_p$ 中。
- 为何高增益放大器仍采用多级级联：若每级的增益带宽积固定为 $|A_0|\omega_p = \omega_{\mathrm{GBW}}$ 且要求总增益 $|A_0|^N = 1000$，单级（$N = 1$）带宽仅为 $0.001\,\omega_{\mathrm{GBW}}$，而三级级联（$N = 3$，每级 $|A_0| = 10$、$\omega_p = 0.1\,\omega_{\mathrm{GBW}}$）的带宽达到 $0.510 \times 0.1\,\omega_{\mathrm{GBW}} = 0.051\,\omega_{\mathrm{GBW}}$——即便计入 $\sqrt{\sqrt[3]{2} - 1}$ 的缩减因子，总带宽仍比单级高出 50 倍以上。

### 结果

$$\omega_{-3\mathrm{dB}} = \sqrt{\sqrt[N]{2} - 1}\;\omega_p .$$

**常见错误：** 断言级联带宽精确等于 $\omega_p/N$ 或 $\omega_p/\sqrt{N}$；$0.833\,\omega_p/\sqrt{N}$ 仅为 $N \gg 1$ 时的渐近近似。

**常见错误：** 将 $-3\ \mathrm{dB}$ 半功率条件误列为幅值降至直流值的 $1/2$（对应 $-6\ \mathrm{dB}$），从而错得 $\sqrt{\sqrt[N]{4} - 1}\,\omega_p$。

**常见错误：** 误用总相移等于 $-45^\circ$ 来定义带宽（错得 $\omega_p\tan(45^\circ/N)$）；$-3\ \mathrm{dB}$ 带宽仅由幅频响应定义。
