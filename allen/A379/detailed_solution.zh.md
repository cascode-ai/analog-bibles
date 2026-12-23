# 详细步骤 - A379

阶跃之前，输出由 M7 保持为低。输入降到 1 V 时，M6 强导通，提供的电流远大于 M7 能吸收的电流，差值给 10 pF 负载充电。延迟就是这一净电流把输出抬到 $V_{DD}/2 = 2$ V 所需的时间；之后 M6 进入线性区，波形变圆，并稳定在两电流相等之处。

### 第 1 步 — 初始状态

$v_{in} = V_{DD} = 4$ V 已保持很久时，$V_{SG6} = V_{DD} - v_{in} = 0 < |V_{TP}|$，M6 截止（$i_6 = 0$）。M7 的 $V_{GS7} = V_{BIAS} - V_{SS} = 1$ V $> V_{TN}$，把输出向下拉直到 $V_{DS7} = 0$、电流为零，所以

$$
v_{out}(0^-) = 0\ \mathrm{V}.
$$

### 第 2 步 — 阶跃后的电流

在 $t = 0$ 时刻 $v_{in}$ 阶跃至 $1$ V 后，$V_{SG6} = V_{DD} - v_{in} = 3$ V，M6 的过驱动电压为 $V_{SG6} - |V_{TP}| = 2.3$ V。定义跨导参数 $\beta_6 = K'_P(W/L)_6 = 500\ \mu\mathrm{A/V^2}$、$\beta_7 = K'_N(W/L)_7 = 11\ \mathrm{mA/V^2}$。只要 $V_{SD6} \ge V_{SG6} - |V_{TP}| = 2.3$ V，即 $v_{out} \le 1.7$ V，M6 就处于饱和区：

$$
i_6 = \frac{K'_P}{2}\Bigl(\frac{W}{L}\Bigr)_6 (V_{SG6} - |V_{TP}|)^2 = \frac{(50\ \mu\mathrm{A/V^2})(10)}{2}(2.3\ \mathrm{V})^2 = 1.3225\ \mathrm{mA} \approx 1.32\ \mathrm{mA}.
$$

M7 的过驱动电压为 $V_{GS7} - V_{TN} = 0.3$ V，因此在 $v_{out} \ge 0.3$ V 时处于饱和区，吸收电流为

$$
i_7 = \frac{K'_N}{2}\Bigl(\frac{W}{L}\Bigr)_7 (V_{GS7} - V_{TN})^2 = \frac{(110\ \mu\mathrm{A/V^2})(100)}{2}(0.3\ \mathrm{V})^2 = 0.495\ \mathrm{mA},
$$

在 $v_{out} < 0.3$ V 时它处于线性区，电流更小。

### 第 3 步 — 到 $V_{DD}/2$ 的延迟

按未舍入的饱和电流计算，净充电电流为 $i_6 - i_7 = 1.3225 - 0.495 = 0.8275\ \mathrm{mA} \approx 0.83$ mA，因此输出几乎线性上升，速率为

$$
\frac{dv_{out}}{dt} = \frac{i_6 - i_7}{C_L} = \frac{0.8275\ \mathrm{mA}}{10\ \mathrm{pF}} = 82.75\ \mathrm{V/\mu s} \approx 83\ \mathrm{V/\mu s},
$$

跨过 $V_{DD}/2 = 2$ V 所需的时间为

$$
t_d \approx \frac{C_L\,\Delta V}{i_6 - i_7} = \frac{(10\ \mathrm{pF})(2\ \mathrm{V})}{0.8275\ \mathrm{mA}} \approx 24.2\ \mathrm{ns} \approx 24\ \mathrm{ns}.
$$

在三个工作区段上对 $C_L\,dv_{out}/dt = i_6 - i_7$ 做精确积分（$0 \to 0.3$ V、M7 处线性区：$3.09$ ns；$0.3 \to 1.7$ V、两管均饱和：$16.92$ ns；$1.7 \to 2.0$ V、M6 处线性区：$3.66$ ns），得 $23.7$ ns；若计入典型沟道长度调制（$\lambda_N = 0.04\ \mathrm{V^{-1}}$，$\lambda_P = 0.05\ \mathrm{V^{-1}}$），延迟会缩短到约 $20$ ns。

### 第 4 步 — 响应形状与最终电平

$v_{out}$ 超过 $1.7$ V（约在 $t \approx 20.0$ ns 达到）后，M6 进入线性区（$V_{SD6} < 2.3$ V），电流减小，斜坡变圆，转为指数趋近 $V_{OH}$，此时 M6 的线性区电流等于 M7 的饱和电流（$495\ \mu\mathrm{A}$）：

$$
i_6 = \beta_6\Bigl[(V_{SG6} - |V_{TP}|)V_{SD6} - \frac{V_{SD6}^2}{2}\Bigr] = i_7,
$$

$$
(500\ \mu\mathrm{A/V^2})\Bigl[(2.3\ \mathrm{V})V_{SD6} - \frac{V_{SD6}^2}{2}\Bigr] = 495\ \mu\mathrm{A} \implies V_{SD6} \approx 0.481\ \mathrm{V},\qquad V_{OH} = V_{DD} - V_{SD6} \approx 3.52\ \mathrm{V},
$$

取满足 $V_{SD6} < 2.3$ V 的物理解。在 $V_{OH}$ 附近，M6 的线性区输出电导为 $g_{ds6} = \beta_6(V_{SG6} - |V_{TP}| - V_{SD6}) \approx (500\ \mu\mathrm{A/V^2})(1.82\ \mathrm{V}) = 0.91\ \mathrm{mS}$，对应渐近稳定时间常数 $\tau = C_L / g_{ds6} \approx 10\ \mathrm{pF} / 0.91\ \mathrm{mS} \approx 11$ ns。

![输入在 t = 0 从 4 V 跳到 1 V 后，输出从 0 V 近似线性上升，在 23.7 ns（约 24 ns）时跨过 2 V，最终稳定在 3.52 V](/q/A379/solution-waveform.zh.svg)

输出在阶跃前保持 0 V，随后以约 83 V/µs 上升，阶跃后约 24 ns（精确值 23.7 ns）跨过逻辑阈值 $V_{DD}/2 = 2$ V，最终稳定在约 3.52 V。
