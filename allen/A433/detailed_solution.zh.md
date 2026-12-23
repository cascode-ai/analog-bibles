# 详细步骤 - A433

当运放具有单个主极点和非常大的直流增益时，闭环 DAC 等效为一个一阶线性系统，其带宽等于反馈系数与角增益带宽积 $\omega_{GB}$ 的乘积。由于每个开关在 $b_i = 0$ 时断开、在 $b_i = 1$ 时接到 $V_{REF}$，接入的输入电阻越多，反馈系数越小、闭环时间常数越长。从 0000 到 1111 的满量程跳变同时使输出阶跃幅值和闭环时间常数达到最大，因此决定了输出建立到 $\pm 0.5\ \mathrm{LSB}$ 以内的最坏情况转换时间。

### 第 1 步 — 反馈系数与闭环带宽

在 $V_{OS} = 0$ 时，同相输入端接地（$v_+ = 0$）。对给定数字码 $(b_0, b_1, b_2, b_3)$，在反相输入节点 $v_-$ 写 KCL 方程：

$$
\sum_{i=0}^{3} \frac{b_i}{R_{i+1}}(v_- - V_{REF}) + \frac{v_- - v_{out}}{R_0} = 0.
$$

定义归一化数字输入权重

$$
D = R_0 \sum_{i=0}^{3} \frac{b_i}{R_{i+1}} = \frac{b_0}{2} + \frac{b_1}{4} + \frac{b_2}{8} + \frac{b_3}{16} = \frac{k}{16},
$$

其中 $k = 8b_0 + 4b_1 + 2b_2 + b_3 \in \{0, 1, \dots, 15\}$。将 KCL 方程两边乘以 $R_0$，得 $(1 + D)v_- = D V_{REF} + v_{out}$，即

$$
v_- = \frac{D}{1 + D}V_{REF} + \frac{1}{1 + D}v_{out} = \beta D V_{REF} + \beta v_{out},
\qquad
\beta = \left.\frac{v_-}{v_{out}}\right|_{V_{REF}=0} = \frac{1}{1 + D}.
$$

运放具有单个主极点 $\omega_p$ 且直流差模增益 $A_0 \to \infty$，其角增益带宽积为有限常数 $\omega_{GB} = A_0\omega_p = 2\pi\,\mathrm{GB} = 2\pi\times 10^6\ \mathrm{rad/s}$：

$$
A(s) = \frac{A_0}{1 + s/\omega_p} \approx \frac{\omega_{GB}}{s}.
$$

将 $V_{out}(s) = -A(s)V_-(s)$ 代入节点方程，得到闭环传递函数

$$
\frac{V_{out}(s)}{V_{REF}(s)} = \frac{-D\,\beta A(s)}{1 + \beta A(s)} \approx \frac{-D}{1 + s/\omega_H},
\qquad
\omega_H = \beta\,\omega_{GB} = \frac{\omega_{GB}}{1 + D}.
$$

因此，闭环 DAC 是一个具有码相关极点 $\omega_H = \beta\,\omega_{GB}$ 和时间常数 $\tau = 1/\omega_H = (1 + D)/\omega_{GB}$ 的一阶系统。

### 第 2 步 — 最坏情况跳变

在时域中，$V_{out}(s) = -(\omega_{GB}/s)V_-(s)$ 对应微分方程 $\mathrm{d}v_{out}/\mathrm{d}t = -\omega_{GB} v_-(t)$，因此 $v_{out}(t)$ 在 $t = 0$ 开关瞬间保持连续。当数字码从已建立的初始码 $D_1$（$v_{out}(0^-) = -D_1 V_{REF}$）跳变到终码 $D_2$ 时，环路按终码对应的带宽 $\omega_H(D_2) = \omega_{GB}/(1 + D_2)$ 建立：

$$
v_{out}(t) = -D_2 V_{REF} + (D_2 - D_1)V_{REF} e^{-\omega_H(D_2)\,t}, \qquad t \ge 0.
$$

对任意非零码跳变（$D_1 \ne D_2$），时刻 $t$ 的剩余误差幅值为 $|D_2 - D_1|\,|V_{REF}|e^{-\omega_H(D_2)\,t}$，其进入 $\pm 0.5\ \mathrm{LSB} = \pm|V_{REF}|/32$ 误差带所需时间为

$$
T(D_1 \to D_2) = \frac{1 + D_2}{\omega_{GB}}\ln\!\left(32\,|D_2 - D_1|\right).
$$

时间常数因子 $1 + D_2$ 与阶跃幅值 $|D_2 - D_1|$ 在从 0000（$D_1 = 0$，$v_{out} = 0$）到 1111（$D_2 = 15/16$，终值 $v_{out}(\infty) = -15V_{REF}/16$）的跳变中同时达到最大。在此最坏情况下，$|D_2 - D_1| = 15/16$ 且 $\beta = 1/(1 + 15/16) = 16/31$，故

$$
\omega_H = \frac{16}{31}\left(2\pi\times 10^6\ \mathrm{rad/s}\right) = 3.243\times 10^6\ \mathrm{rad/s},
\qquad
\tau = \frac{1}{\omega_H} = 0.308\ \mu\mathrm{s}.
$$

（对于从 1111 到 0000 的反向满量程跳变，所有开关均断开，故 $D_2 = 0$、$\beta = 1$、$\omega_H = \omega_{GB}$，建立时间为 $\ln(30)/\omega_{GB} = 0.541\ \mu\mathrm{s}$，几乎快一倍。）

### 第 3 步 — 建立到半个 LSB 以内

对从 0000 到 1111 的阶跃，要求剩余误差幅值 $\tfrac{15}{16}|V_{REF}|e^{-\omega_H t}$ 降到 $\tfrac{1}{2}\,\mathrm{LSB} = |V_{REF}|/32$ 以内：

$$
\frac{15}{16}|V_{REF}|e^{-\omega_H T} \le \frac{|V_{REF}|}{32}
\quad\Rightarrow\quad
e^{-\omega_H T} \le \frac{1}{30}
\quad\Rightarrow\quad
T = \frac{\ln 30}{\omega_H} = \frac{3.401}{3.243\times 10^6\ \mathrm{s}^{-1}} = 1.049\ \mu\mathrm{s} \approx 1.05\ \mu\mathrm{s}.
$$

最坏情况转换时间为 $1.05\ \mu\mathrm{s}$，即 $\ln 30 \approx 3.40$ 个 $0.308\ \mu\mathrm{s}$ 的闭环时间常数。若将满量程阶跃幅值近似为 $|V_{REF}|$ 而非 $\tfrac{15}{16}|V_{REF}|$（等价地，要求相对实际阶跃的归一化误差满足 $e^{-\omega_H T} \le 1/2^{4+1} = 1/32$），则得到略保守的 $T = \ln(32)/\omega_H = 1.069\ \mu\mathrm{s} \approx 1.07\ \mu\mathrm{s}$。上述线性建立分析假设运放不发生压摆；此外，$\mathrm{GB} = 1\ \mathrm{MHz}$ 必须换算为角频率 $\omega_{GB} = 2\pi\times 10^6\ \mathrm{rad/s}$，若直接代入 $10^6\ \mathrm{rad/s}$ 会将 $T$ 高估 $2\pi$ 倍。
