# 详细步骤 - G301

第二级输入端对地的并联电容只会降低主极点；与密勒补偿不同，它不会在第二级两侧形成前馈通路，也不会把 $500\ \mathrm{kHz}$ 极点分裂开。因此 $500\ \mathrm{kHz}$ 和 $10\ \mathrm{MHz}$ 两个极点都留在环路中：
$$
a(j\omega)=\frac{a_0}{(1+j\omega/|p_1|)(1+j\omega/|p_2|)(1+j\omega/|p_3|)},
$$
其中 $|p_2|/(2\pi)=500\ \mathrm{kHz}$，$|p_3|/(2\pi)=10\ \mathrm{MHz}$。下面先由 $60^\circ$ 相位裕度确定允许的最高单位增益频率 $f_u$，再将主极点 $|p_1|$ 置于使开环增益在 $f_u$ 处穿越 $0\ \mathrm{dB}$ 的位置，最后由节点电阻 $R_1 = 1.95\ \mathrm{M\Omega}$ 求出并联电容 $C$。

### 第 1 步 — $60^\circ$ 相位裕度下的单位增益频率

在单位增益反馈（$f_{\mathrm{fb}}=1$）下，环路增益等于开环增益，$T(j\omega)=a(j\omega)$。在远高于主极点的交点 $f_u \gg |p_1|/(2\pi)$ 处，主极点贡献 $-90^\circ$（误差小于 $0.0003^\circ$）。为获得 $\mathrm{PM} = 60^\circ$（即 $\angle a(j2\pi f_u) = -120^\circ$），两个次极点最多只能共贡献 $30^\circ$ 相移：
$$
\tan^{-1}\!\left(\frac{f_u}{500\ \mathrm{kHz}}\right)+\tan^{-1}\!\left(\frac{f_u}{10\ \mathrm{MHz}}\right)=30^\circ .
$$
令 $x = f_u / (500\ \mathrm{kHz})$（则 $f_u/(10\ \mathrm{MHz}) = x/20$），对两边取正切得
$$
\frac{x + x/20}{1 - x^2/20} = \tan 30^\circ = \frac{1}{\sqrt{3}}
\ \Longrightarrow\ 
x^2 + 21\sqrt{3}\,x - 20 = 0,
$$
取正根 $x = (\sqrt{1403} - 21\sqrt{3})/2 = 0.5418$，解得
$$
f_u = 270.9\ \mathrm{kHz} \approx 271\ \mathrm{kHz}
$$
（其中 $500\ \mathrm{kHz}$ 极点贡献 $28.45^\circ \approx 28.4^\circ$，$10\ \mathrm{MHz}$ 极点贡献 $1.55^\circ \approx 1.6^\circ$）。

### 第 2 步 — 主极点（渐近线设计）

低频开环增益为
$$
a_0 = 10^{108/20} = 2.512 \times 10^5 .
$$
在远高于 $|p_1|/(2\pi)$ 且低于 $500\ \mathrm{kHz}$ 的频段内，波特图幅频渐近线以 $-20\ \mathrm{dB/dec}$ 滚降：
$$
|a(j2\pi f)|_{\mathrm{asym}} = \frac{a_0 |p_1|}{\omega} = \frac{a_0\,(|p_1|/2\pi)}{f}.
$$
令该渐近幅值在 $f_u = 270.9\ \mathrm{kHz}$ 处等于 $1$（$0\ \mathrm{dB}$），得
$$
\frac{|p_1|}{2\pi} = \frac{f_u}{a_0} = \frac{270.9\ \mathrm{kHz}}{2.512 \times 10^5} = 1.078\ \mathrm{Hz} \approx 1.08\ \mathrm{Hz}.
$$

### 第 3 步 — 并联电容

外加电容 $C$ 并联在第二级输入节点对地（该节点小信号对地电阻 $R_1 = 1.95\ \mathrm{M\Omega}$），主极点即该节点的 $RC$ 极点 $|p_1| = 1/[R_1(C_1 + C)]$，其中 $C_1$ 为补偿前的节点固有电容。补偿前 $30\ \mathrm{kHz}$ 极点对应的电容仅为
$$
C_1 = \frac{1}{2\pi (30\ \mathrm{kHz})(1.95\ \mathrm{M\Omega})} = 2.72\ \mathrm{pF},
$$
与外加电容相比可以忽略。因此
$$
C \approx \frac{1}{2\pi (1.078\ \mathrm{Hz})(1.95\ \mathrm{M\Omega})} = 75.7\ \mathrm{nF} \approx 76\ \mathrm{nF}
$$
（使用未舍入中间值计算为 $75.68\ \mathrm{nF}$）。在这一渐近设计中，开环增益在 $271\ \mathrm{kHz}$（约 **$270\ \mathrm{kHz}$**）处降到 $0\ \mathrm{dB}$。

### 第 4 步 — 精确三极点校验与比较

在 $f_u = 270.9\ \mathrm{kHz}$ 处，两个次极点使实际增益幅值 $|a|$ 相对 $-20\ \mathrm{dB/dec}$ 渐近线进一步衰减
$$
\sqrt{\left(1 + \left(\frac{270.9}{500}\right)^2\right)\left(1 + \left(\frac{270.9}{10000}\right)^2\right)} = \sqrt{(1 + 0.5418^2)(1 + 0.02709^2)} = 1.138 \approx 1.14 \quad (1.12\ \mathrm{dB}).
$$
因此取渐近设计值 $C = 75.7\ \mathrm{nF}$ 时，求解 $|a(j2\pi f)| = 1$ 得到的真实 $0\ \mathrm{dB}$ 频率更低，为 $243.5\ \mathrm{kHz}$，$\mathrm{PM} = 62.6^\circ \approx 63^\circ$（若取舍入值 $C = 76\ \mathrm{nF}$，真实 $0\ \mathrm{dB}$ 频率为 $242.6\ \mathrm{kHz} \approx 243\ \mathrm{kHz}$，$\mathrm{PM} = 62.7^\circ \approx 63^\circ$）。

若在精确三极点模型中同时要求 $|a(j2\pi f_u)| = 1$ 且 $\mathrm{PM} = 60^\circ$，则主极点需按系数 $1.138$ 升高：
$$
\frac{|p_1|}{2\pi} = 1.078\ \mathrm{Hz} \times 1.138 = 1.227\ \mathrm{Hz} \approx 1.23\ \mathrm{Hz},
$$
相应并联电容为
$$
C = \frac{75.68\ \mathrm{nF}}{1.1378} = 66.5\ \mathrm{nF} \approx 67\ \mathrm{nF},
$$
此时开环增益精确在 $270.9\ \mathrm{kHz}$（$\approx 271\ \mathrm{kHz}$）处为 $0\ \mathrm{dB}$，$\mathrm{PM} = 60.0^\circ$。

与同一运放的密勒补偿（配套前题中第二级 $g_m R_2 \approx 551$，渐近设计 $C \approx 6.4\ \mathrm{pF}$ / 精确设计 $5.6\ \mathrm{pF}$，$0\ \mathrm{dB}$ 频率约 $5.8\ \mathrm{MHz}$）相比，并联补偿由于 $500\ \mathrm{kHz}$ 极点仍留在环路中，带宽约低 $21$ 倍（$\approx 20$ 倍）；所需电容则大四个数量级（约 $1.2 \times 10^4$ 倍），因为它既没有密勒倍增因子 $g_m R_2 \approx 551$，又必须将主极点设置得低约 $21$ 倍。

结论：按波特图渐近线设计得 $C \approx 75.7\ \mathrm{nF}$（$\approx 76\ \mathrm{nF}$），渐近 $0\ \mathrm{dB}$ 频率为 $271\ \mathrm{kHz}$（实际 $243.5\ \mathrm{kHz}$，取 $76\ \mathrm{nF}$ 时为 $242.6\ \mathrm{kHz}$）；按精确三极点计算得 $C \approx 66.5\ \mathrm{nF}$（$\approx 67\ \mathrm{nF}$），精确 $0\ \mathrm{dB}$ 频率为 $271\ \mathrm{kHz}$、$\mathrm{PM} = 60^\circ$。
