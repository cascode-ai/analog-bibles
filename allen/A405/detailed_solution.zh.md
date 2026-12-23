# 详细步骤 - A405

对单极点运放施加负反馈，会把其极点频率向外推移 $1+A_0\beta$ 倍，其中 $\beta$ 为反馈系数。闭环增益越高，$\beta$ 越小，带宽扩展越有限。把同样的总增益拆分成两级级联后，每级的 $\beta$ 都大得多，代价只是两个级联极点带来的带宽收缩。

### 第 1 步 — 单级反相放大器的闭环响应

将运放建模为理想端口压控电压源（$R_{\mathrm{in}} = \infty$、$R_{\mathrm{out}} = 0$），并在 $s = -\omega_p$ 处具有唯一主极点：

$$
A(s) = \frac{A_0}{1 + s/\omega_p}, \qquad A_0 = 1000\ \mathrm{V/V}, \qquad \omega_p = 10^4\ \mathrm{rad/s}, \qquad GB = A_0\omega_p = 10^7\ \mathrm{rad/s}.
$$

对于输入电阻为 $R_1$、反馈电阻为 $R_2$ 且同相端接地（$v_+ = 0$）的反相级，有 $v_{\mathrm{out}} = -A(s)v_-$。在反相输入端 $v_-$ 列写 KCL 方程：

$$
\frac{v_- - v_{\mathrm{in}}}{R_1} + \frac{v_- - v_{\mathrm{out}}}{R_2} = 0
\quad\Longrightarrow\quad
v_- = \frac{R_2}{R_1+R_2}v_{\mathrm{in}} + \frac{R_1}{R_1+R_2}v_{\mathrm{out}}.
$$

由此可得反馈系数（feedback factor）$\beta = R_1/(R_1+R_2)$（噪声增益 $1/\beta = 1 + R_2/R_1$）；代入 $v_- = -v_{\mathrm{out}}/A(s)$，得到闭环传递函数：

$$
H(s) = \frac{V_{\mathrm{out}}(s)}{V_{\mathrm{in}}(s)}
= -\frac{R_2}{R_1}\cdot\frac{A(s)\beta}{1+A(s)\beta}
= -\frac{R_2}{R_1}\cdot\frac{A_0\beta}{1+A_0\beta}\cdot\frac{1}{1+s/[\omega_p(1+A_0\beta)]}.
$$

闭环极点位于 $s = -\omega_p(1+A_0\beta)$，因此单级闭环 $-3\ \mathrm{dB}$ 角频率为

$$
\omega_{-3\,\mathrm{dB}} = \omega_p(1+A_0\beta) = \omega_p + GB\cdot\beta.
$$

### 第 2 步 — 结构 (a)：单级，$R_1 = R$，$R_2 = 25R$

此时 $\beta = R/(R + 25R) = 1/26$（噪声增益 $1/\beta = 26$），故

$$
A_0\beta = \frac{1000}{26} \approx 38.46, \qquad
\omega_{-3\,\mathrm{dB},a} = (10^4\ \mathrm{rad/s})\!\left(1 + \frac{1000}{26}\right) \approx 394.6\ \mathrm{krad/s} \approx 395\ \mathrm{krad/s},
$$

折合频率为 $f_{-3\,\mathrm{dB},a} = \omega_{-3\,\mathrm{dB},a}/(2\pi) \approx 62.8\ \mathrm{kHz}$。闭环直流增益为

$$
H_a(0) = -25\cdot\frac{1000/26}{1 + 1000/26} = -\frac{25}{1 + 26/1000} \approx -24.37 \approx -24.4\ \mathrm{V/V}.
$$

### 第 3 步 — 结构 (b)：两级级联，每级 $R_1 = R$，$R_2 = 5R$

由于运放输出电阻 $R_{\mathrm{out}} = 0$，第二级的输入电阻不会对第一级输出形成加载效应，故总传递函数直接为 $H_b(s) = [H_1(s)]^2$。每一级的 $\beta = R/(R + 5R) = 1/6$（噪声增益 $1/\beta = 6$），因此

$$
A_0\beta = \frac{1000}{6} \approx 166.7, \qquad
\omega_1 = (10^4\ \mathrm{rad/s})\!\left(1 + \frac{1000}{6}\right) \approx 1.677\ \mathrm{Mrad/s} \approx 1.68\ \mathrm{Mrad/s}\quad (267\ \mathrm{kHz}),
$$

$$
H_1(0) = -5\cdot\frac{1000/6}{1 + 1000/6} = -\frac{5}{1 + 6/1000} \approx -4.970\ \mathrm{V/V}.
$$

两次反相相互抵消，总直流增益为 $H_b(0) = [H_1(0)]^2 \approx (-4.970)^2 = +24.70 \approx +24.7\ \mathrm{V/V}$，幅值与 (a) 基本相同。级联电路在 $s = -\omega_1$ 处有两个重合实极点，其幅频响应为

$$
|H_b(j\omega)| = \frac{|H_b(0)|}{\left|(1 + j\omega/\omega_1)^2\right|} = \frac{|H_b(0)|}{1 + (\omega/\omega_1)^2}.
$$

由 $-3\ \mathrm{dB}$ 条件 $|H_b(j\omega_{-3\,\mathrm{dB},b})| = |H_b(0)|/\sqrt{2}$ 得 $1 + (\omega_{-3\,\mathrm{dB},b}/\omega_1)^2 = \sqrt{2}$，于是

$$
\omega_{-3\,\mathrm{dB},b} = \omega_1\sqrt{\sqrt{2}-1} \approx (0.6436)(1.677\ \mathrm{Mrad/s}) \approx 1.079\ \mathrm{Mrad/s} \approx 1.08\ \mathrm{Mrad/s},
$$

折合频率为 $f_{-3\,\mathrm{dB},b} = \omega_{-3\,\mathrm{dB},b}/(2\pi) \approx 172\ \mathrm{kHz}$。

### 第 4 步 — 比较

| 结构 | 总直流增益 | 单级 $-3\ \mathrm{dB}$ 带宽 | 总 $-3\ \mathrm{dB}$ 带宽 |
|---|---|---|---|
| (a) 单级，$R_2 = 25R$ | $-24.4\ \mathrm{V/V}$ | $395\ \mathrm{krad/s}$（$62.8\ \mathrm{kHz}$） | $395\ \mathrm{krad/s}$（$62.8\ \mathrm{kHz}$） |
| (b) 两级，每级 $R_2 = 5R$ | $+24.7\ \mathrm{V/V}$ | $1.68\ \mathrm{Mrad/s}$（$267\ \mathrm{kHz}$） | $1.08\ \mathrm{Mrad/s}$（$172\ \mathrm{kHz}$） |

在总增益幅值几乎相同的情况下（极性相反），两级级联的带宽是单级结构的

$$
\frac{\omega_{-3\,\mathrm{dB},b}}{\omega_{-3\,\mathrm{dB},a}} = \frac{1.079\ \mathrm{Mrad/s}}{0.3946\ \mathrm{Mrad/s}} \approx 2.73 \approx 2.7
$$

倍。从物理上看，每一级反相放大器都是在固定的增益带宽积（gain-bandwidth product）$GB = A_0\omega_p = 10^7\ \mathrm{rad/s}$ 下，以**噪声增益** $1/\beta = 1 + R_2/R_1$（而非信号增益 $R_2/R_1$）换取带宽：将 $1/\beta$ 从 (a) 中的 $26$ 降为 (b) 中每级的 $6$，使单级带宽扩大为原来的 $\omega_1/\omega_{-3\,\mathrm{dB},a} = 1.677/0.3946 \approx 4.25$ 倍（接近噪声增益比 $26/6 \approx 4.33$，而不是 $25/5 = 5$）；两级相同极点级联只损失 $\sqrt{\sqrt{2}-1} \approx 0.6436$ 的收缩因子，最终仍保留 $4.249 \times 0.6436 \approx 2.73$ 倍的净带宽优势。
