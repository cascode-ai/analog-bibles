该反相器（inverter）的特性曲线向左移动，转换区变宽：
- 输出在 $V_{in} \approx 0$ 处（而不是 0.7 V）就开始下降。
- 输出在 $V_{in} = V_{DD} - |V_{THP}| = 2.0$ V 处（而不是 2.2 V）降到 0。
- 开关阈值（switching threshold）从 $V_M = (2.2 + 0.7r)/(1+r)$ 降到 $V_M = 2.0/(1+r)$，其中 $r = \sqrt{\mu_n(W/L)_1/[\mu_p(W/L)_2]}$。$r = 1$ 时为 1.45 V → 1.0 V；$W/L$ 相等（$r = 1.87$，标称工艺 $\mu_n/\mu_p \approx 3.5$）时为 1.22 V → 0.70 V。

细节：
- 目标情况：$V_{in} < 0.7$ V 时 $V_{out} = 3$ V，$V_{in} > 2.2$ V 时 $V_{out} = 0$，在 0.7 V 与 2.2 V 之间两个器件都导通（窗口宽 1.5 V）。
- 无注入：$V_{in} > 0$ 时 $M_1$ 导通，$V_{in} < 2.0$ V 时 $M_2$ 导通，因此在 0–2.0 V 范围内两者都导通（窗口宽 2.0 V）。在 $V_M$ 处两者都处于饱和区（saturation region）：$\sqrt{\mu_n(W/L)_1}(V_M - 0) = \sqrt{\mu_p(W/L)_2}(3 - V_M - 1)$，因此 $V_M = 2/(1+r)$。向左的偏移量为 $(0.2 + 0.7r)/(1+r)$。
- 后果：转换区偏离中心，低电平一侧的噪声容限（noise margin）减小；NMOS 在 $V_{in} = 0$ 时已处于阈值，因而存在漏电，高电平略有下降；$V_M$ 处的直通电流（crowbar current）更大，为 $\tfrac12\mu_nC_{ox}(W/L)_1[2/(1+r)]^2$，而目标情况为 $\tfrac12\mu_nC_{ox}(W/L)_1[1.5/(1+r)]^2$，即约为 1.8 倍。
- 计入沟道长度调制（channel-length modulation）时，$V_M$ 处的增益降为目标值的约 1.5/2.0 = 0.75，因为 $V_M$ 处两管的过驱动电压（overdrive voltage）之和为 2.0 V 而不是 1.5 V。此项可选。

![r = 1 时目标阈值与无阈值调整注入下的 CMOS 反相器传输特性对比曲线](/q/R691/solution-curves.zh.svg)
