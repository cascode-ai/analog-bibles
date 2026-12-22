# 详细步骤 - alsim-09-5-06

由设计指标逐项推导最小开环增益、增益带宽积、压摆率及输出级晶体管尺寸要求，选定带动态压摆率增强器（SRE）的轨到轨输入/轨到轨 AB 类输出运放拓扑，在 MOSIS AMI C5 $0.5\ \mu\mathrm{m}$ CMOS 工艺下完成全电路尺寸设计，并用 `ngspice`（BSIM3v3 模型、$C_L = 10\text{ pF}$）验证全部直流、交流、ICMR、输出摆幅与瞬态阶跃建立性能，最后严格依据仿真数值计算 SCORE。

### 第 1 步 — 由建立精度、建立时间与功耗推导电路指标

1. **最小开环直流增益（$A_0$）：**
   单位增益跟随器的闭环传递比为 $V_{\text{out}}/V_{\text{in}} = A_0/(1 + A_0)$，静态增益误差为
   $$\varepsilon_{\text{static}} = \left|1 - \frac{A_0}{1 + A_0}\right| = \frac{1}{1 + A_0} \le 0.02 \implies A_0 \ge 49 \quad (33.8\text{ dB} \approx 34\text{ dB}).$$
   若 $A_0$ 仅取 $49$，静态误差就会占满全部 $2\,\%$ 容差，动态建立将毫无余量。因此实际设计取 $A_0 \gtrsim 60\text{–}75\text{ dB}$，使静态误差 $< 0.1\,\%$。

2. **线性建立与大信号压摆的时间分配：**
   对单主极点近似的单位增益跟随器，当 $\text{GBW} = 10\text{ MHz}$ 时，闭环时间常数为
   $$\tau = \frac{1}{2\pi\,\text{GBW}} = \frac{1}{2\pi(10\text{ MHz})} = 15.92\text{ ns}.$$
   线性指数建立到 $2\,\%$ 误差所需时间为
   $$t_{\text{lin}}(2\,\%) = \tau\ln\!\left(\frac{1}{0.02}\right) = 3.912\,\tau \approx 62.3\text{ ns},$$
   在 $100\text{ ns}$ 预算内仅剩 $< 38\text{ ns}$ 给大信号压摆。将标称 GBW 提高至约 $15\text{–}17\text{ MHz}$（$\tau \approx 9.4\text{–}10.6\text{ ns}$），可把线性建立时间压缩到约 $37\text{–}42\text{ ns}$，留出约 $55\text{–}60\text{ ns}$ 用于大阶跃压摆。

3. **固定尾电流 A 类架构在 $2\text{ mW}$ 预算下必然失效的原因：**
   单 $5\text{ V}$ 电源下，$2\text{ mW}$ 标称功耗限定的总静态电源电流为
   $$I_{DDQ,\max} = \frac{2\text{ mW}}{5\text{ V}} = 400\ \mu\mathrm{A}.$$
   对于固定尾电流 $I_{\text{tail}}$ 的 A 类密勒补偿输入级，压摆率受限于
   $$\text{SR} = \frac{I_{\text{tail}}}{C_c} = \frac{2 I_{D1}}{C_c} = \frac{g_{m1}}{C_c}\cdot V_{ov1} = 2\pi\,\text{GBW}\cdot V_{ov1}.$$
   取 $\text{GBW} = 10\text{–}15\text{ MHz}$、$V_{ov1} \approx 0.15\text{–}0.30\text{ V}$，压摆率仅约 $10\text{–}28\text{ V/}\mu\mathrm{s}$，$3\text{–}4\text{ V}$ 阶跃仅压摆就需 $110\text{–}350\text{ ns}$，远超 $100\text{ ns}$。同时，在 $50\text{ ns}$ 内对 $C_L = 10\text{ pF}$ 充放电 $4\text{ V}$ 至少需要 $0.8\text{ mA}$ 平均电流（峰值需 $1.5\text{–}2.5\text{ mA}$），同样远超 $400\ \mu\mathrm{A}$ 的静态总预算。因此，**两级都必须提供远大于静态偏置的动态压摆电流**：
   - 输出级采用 **推挽 AB 类结构**，在 $< 200\ \mu\mathrm{A}$ 静态电流下提供毫安级峰值充放电能力；
   - 输入/补偿级配合 **压摆率增强器（SRE）**（或 AB 类/自适应偏置输入级），仅在大阶跃期间动态加速密勒电容充放电，而不增加静态功耗。

4. **输出级跨导与宽长比核算（$C_L = 10\text{ pF}$）：**
   两级密勒补偿运放（经调零电阻消除或左移右半平面零点后）要在 $\text{GBW} \ge 10\text{ MHz}$ 时获得 $\text{PM} \ge 60^\circ$，输出次主极点 $f_{p2} \approx g_{m,\text{out}}/(2\pi C_L)$ 需满足 $f_{p2} \ge 2.2\,\text{GBW}$，即
   $$g_{m,\text{out}} \ge 2.2 \times 2\pi(10\text{ MHz})(10\text{ pF}) = 1.382\text{ mS} \approx 1.4\text{ mS}.$$
   在交流同相驱动的推挽 AB 类输出级中，共源 PMOS（`MOP`）与 NMOS（`MON`）的小信号跨导叠加：$g_{m,\text{out}} = g_{mn} + g_{mp}$。代入题给平方律参数（$k'_n = \mu_n C_{ox} \approx 113\ \mu\mathrm{A/V^2}$，$k'_p = \mu_p C_{ox} \approx 38\ \mu\mathrm{A/V^2}$）核算：
   - 若选用较小输出管（NMOS $W/L = 10\text{–}15$、PMOS $W/L = 30\text{–}40$），在 $I_{DQ} = 150\text{–}200\ \mu\mathrm{A}$ 下单管跨导仅为 $g_{mn} = \sqrt{2 k'_n (W/L) I_D} = 0.58\text{–}0.82\text{ mS}$、$g_{mp} = 0.585\text{–}0.78\text{ mS}$。在其下界（$10/30$、$150\ \mu\mathrm{A}$），即便按推挽相加也仅 $1.17\text{ mS}$（在 AMI C5 BSIM3v3 模型下因 `WINT` 宽度缩减与迁移率退化进一步降至 $1.03\text{ mS}$），仍低于 $1.38\text{ mS}$；若要求单管达到 $1.38\text{ mS}$，单管就需要 $564\text{–}846\ \mu\mathrm{A}$，超出 $400\ \mu\mathrm{A}$ 总预算；同时过驱动电压高达 $V_{ov} = \sqrt{2 I_D/(k' W/L)} \approx 0.49\text{–}0.52\text{ V}$（BSIM3v3 中 $V_{dsat} \approx 0.32\text{–}0.42\text{ V}$），与近轨饱和摆幅要求矛盾。
   - 按 $g_m/I_D \approx 8\text{–}9\text{ V}^{-1}$、$I_{DQ} \approx 175\ \mu\mathrm{A}$ 选取尺寸：
     $$\left(\frac{W}{L}\right)_n \approx \frac{(1.4\text{ mS})^2}{2(113\ \mu\mathrm{A/V^2})(175\ \mu\mathrm{A})} \approx 49.5 \to 50, \qquad \left(\frac{W}{L}\right)_p \approx \frac{(1.4\text{ mS})^2}{2(38\ \mu\mathrm{A/V^2})(175\ \mu\mathrm{A})} \approx 147 \to 150.$$
     取 `MON` $= 30\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$（$W/L = 50$，$M = 10$ 个 $3\ \mu\mathrm{m}$ 单元指）和 `MOP` $= 90\ \mu\mathrm{m}/0.6\ \mu\mathrm{m}$（$W/L = 150$，$M = 10$ 个 $9\ \mu\mathrm{m}$ 单元指），既可把饱和压降降至 $V_{dsat} \approx 0.19\text{ V}$，又使单管即达到 $g_{mn} = 1.51\text{ mS}$、$g_{mp} = 1.65\text{ mS}$，推挽静态总输出跨导 $g_{m,\text{out}} = 3.16\text{ mS}$（$f_{p2} \approx 50.2\text{ MHz}$），可在 $\text{GBW} \approx 17\text{ MHz}$ 时维持 $> 60^\circ$ 相位裕度并提供 $> 2\text{ mA}$ 峰值压摆电流。

### 第 2 步 — 电路拓扑设计与标注原理图

参考设计由五个功能模块构成，针对单 $5\text{ V}$ 电源与 $400\ \mu\mathrm{A}$ 预算做了协同优化：

1. **恒定 $g_m$ 互补轨到轨输入级：** 并联 NMOS（`M1N`、`M2N`，$24/1.0\ \mu\mathrm{m}$）与 PMOS（`M1P`、`M2P`，$72/1.0\ \mu\mathrm{m}$）差分对，各自基础尾电流为 $20\ \mu\mathrm{A}$（`MTN0`、`MTP0`）。当 $V_{CM} < 1.2\text{ V}$ 时 NMOS 对截止，开关管 `MSWN`（$V_{b,\text{swn}} = 1.17\text{ V}$）将这 $20\ \mu\mathrm{A}$ 经 $1:1.5$ 电流镜（`MSWP_M1/M2`）转向注入 PMOS 尾电流节点；对称地，当 $V_{CM} > 3.7\text{ V}$ 时，`MSWP`（$V_{b,\text{swp}} = 3.79\text{ V}$）经 `MSWN_M1/M2` 提升 NMOS 尾电流。在中等反型区工作时，单对工作下的 $2.5\times$ 尾电流补偿把总跨导 $g_{m1}$ 稳定在 $372\text{–}458\ \mu\mathrm{S}$，且静态功耗在整个 $0\text{–}5\text{ V}$ ICMR 内几乎平坦。
2. **电流镜求和级：** 不采用会限制大信号压摆电流的固定偏置折叠共源共栅，而是使用单元指匹配的电流镜（`M3P–M10N`，$L = 1.2\ \mu\mathrm{m}$）直接合并两对输入管的四路漏极电流：使 `M3P` 承载 $I_{1n} + I_{2p}$、`M7N` 承载 $I_{1p} + I_{2n}$，并经 `M5P` 与 `M8N`（静态电流约 $22.6\ \mu\mathrm{A}$）驱动输出级栅极节点 `vgp` 与 `vgn`。
3. **Monticelli 浮置 AB 类控制：** 互补管 `MAB_N`（$3/0.6\ \mu\mathrm{m}$）与 `MAB_P`（$9/0.6\ \mu\mathrm{m}$）并联跨接在 `vgp` 与 `vgn` 之间，由两条 $10\ \mu\mathrm{A}$ 跨导线性偏置支路（`MB_AB1–6`，内含 `MOP`/`MON` 的 $1/10$ 单元复制管）提供栅偏置 $V_{bp,ab} = 2.69\text{ V}$、$V_{bn,ab} = 2.12\text{ V}$。直流下精确将 `vgp` $= 3.92\text{ V}$、`vgn` $= 0.99\text{ V}$ 稳定在输出静态电流 $I_{DQ,\text{out}} = 178.6\ \mu\mathrm{A}$；交流下两节点同相耦合，实现推挽驱动。
4. **轨到轨 AB 类输出级与对称分裂密勒补偿：** `MOP`（$90/0.6\ \mu\mathrm{m}$）与 `MON`（$30/0.6\ \mu\mathrm{m}$）驱动 $C_L = 10\text{ pF}$。两条对称密勒支路（`CCP = CCN = 1.8 pF`，总补偿电容 $C_c = 3.6\text{ pF}$）串联调零电阻（`RCP = RCN = 1.0 kΩ`），因 $R_c = 1.0\text{ k}\Omega > 2/g_{m,\text{out}} = 634\ \Omega$，右半平面零点被推至左半平面补偿相位滞后，得到 $\text{GBW} = 17.05\text{ MHz}$、$\text{PM} = 61.9^\circ$。
5. **限流宽死区互补压摆率增强器（SRE）：** 四组微电流（各 $5\ \mu\mathrm{A}$ 尾电流）失配比例 NMOS/PMOS 差分对（`3/15` 对 `12/1`、`3/5` 对 `36/1`）在 $0\text{–}5\text{ V}$ 全共模范围内检测大差分输入误差 $|V_{in+} - V_{in-}| > 0.5\text{ V}$。当 $|V_{id}| < 0.5\text{ V}$ 时，零静态功耗泄放管（`MSRE_DB`、`MSRE_UB`）将助推输出管（`MSRE_DO1,2`、`MSRE_UO1,2`）彻底关断（泄漏 $< 10\ \mathrm{pA}$），完全不影响小信号交流响应、失调与稳定性；当 $|V_{id}| > 0.5\text{ V}$ 时，限流管（`MSRE_DLIM`、`MSRE_ULIM`）对注入 `vgp`/`vgn` 的动态电流设限，确保单侧或双侧检测器同时导通时压摆电流平稳一致，将大信号压摆率提高 $5\text{–}6$ 倍且不引发过冲极限环。

![AMI C5 0.5 µm CMOS 轨到轨输入/输出 AB 类预充电缓冲运放标注原理图](/q/alsim-09-5-06/solution-schematic.zh.svg)

### 第 3 步 — 完整 AMI C5 BSIM3v3 SPICE 网表

仿真在 `ngspice` 中完成，采用 MOSIS 公开的 AMI C5 $0.5\ \mu\mathrm{m}$ BSIM3v3 模型卡（`C5_models.txt`，`LEVEL = 8`、`VERSION = 3.1`、`TOX = 1.39E-8`、`VTH0 = +0.6696 V` / `-0.9214 V`、`U0 = 458.4` / `212.0 cm²/V·s`；按题干允许移除了 ngspice 忽略的 `XL = 0` / `XW = 0` 字段以实现零告警仿真）。全部晶体管满足绘制沟长 $L \ge 0.6\ \mu\mathrm{m}$、单元指宽 $W \ge 3.0\ \mu\mathrm{m}$，通过并联数 `M` 消除 `WINT` 失配，并包含实际源漏结寄生参数 `AD = AS = 1.8µm × W`、`PD = PS = 2W + 3.6µm`：

```spice
* alsim-09-5-06: Rail-to-Rail Input/Output Class-AB Precharge Buffer (AMI C5 0.5um BSIM3v3)
* 引用 MOSIS AMI C5 BSIM3v3 模型卡（.MODEL CMOSN NMOS LEVEL=8 VERSION=3.1 ... 及 CMOSP PMOS）
.include ami_c5_bsim3.mod

.subckt rropamp inp inn out vdd vss
* 1. 主偏置基准 (Iref = 10 uA)
IREF vdd nb_ref 10u
MBN0 nb_ref nb_ref vss vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MBN1 pb_ref nb_ref vss vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MBP0 pb_ref pb_ref vdd vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u

* 2. 恒定 gm 共模转向开关偏置 (Vb,swn = 1.17 V, Vb,swp = 3.79 V)
MBS1 vb_swn pb_ref vdd vdd CMOSP W=9u L=1.8u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MBS2 vb_swn vb_swn vss vss CMOSN W=3u L=3.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MBS3 vb_swp nb_ref vss vss CMOSN W=3u L=1.8u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MBS4 vb_swp vb_swp vdd vdd CMOSP W=6u L=3.0u AD=10.8p AS=10.8p PD=15.6u PS=15.6u

* 3. 互补轨到轨输入级（1:1.5 恒定 gm 电流转向）
MTN0    tn_com nb_ref vss    vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
MSWN    d_swn  vb_swn tn_com vss CMOSN W=12u L=0.6u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
M1N     n_l    inn    tn_com vss CMOSN W=12u L=1.0u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
M2N     n_r    inp    tn_com vss CMOSN W=12u L=1.0u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
MSWP_M1 d_swn  d_swn  vdd    vdd CMOSP W=12u L=1.2u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=2
MSWP_M2 tp_com d_swn  vdd    vdd CMOSP W=12u L=1.2u AD=21.6p AS=21.6p PD=27.6u PS=27.6u M=3

MTP0    tp_com pb_ref vdd    vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=2
MSWP    d_swp  vb_swp tp_com vdd CMOSP W=18u L=0.6u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=2
M1P     p_l    inn    tp_com vdd CMOSP W=18u L=1.0u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=4
M2P     p_r    inp    tp_com vdd CMOSP W=18u L=1.0u AD=32.4p AS=32.4p PD=39.6u PS=39.6u M=4
MSWN_M1 d_swp  d_swp  vss    vss CMOSN W=6u  L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
MSWN_M2 tn_com d_swp  vss    vss CMOSN W=6u  L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=3

* 4. 电流镜求和级
M3P  n_l n_l vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=4
M4P  n_r n_r vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
M6P  p_l n_r vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=2
M7N  p_l p_l vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=4
M9N  p_r p_r vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=2
M10N n_l p_r vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=2
M5P  vgp n_l vdd vdd CMOSP W=6u L=1.2u AD=10.8p AS=10.8p PD=15.6u PS=15.6u M=4
M8N  vgn p_l vss vss CMOSN W=4u L=1.2u AD=7.2p  AS=7.2p  PD=11.6u PS=11.6u M=4

* 5. Monticelli 浮置 AB 类控制与跨导线性偏置支路
MB_AB1 vbp_ab nb_ref vss   vss CMOSN W=6u  L=1.8u AD=10.8p AS=10.8p PD=15.6u PS=15.6u
MB_AB2 vbp_m  vbp_m  vdd   vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MB_AB3 vbp_ab vbp_ab vbp_m vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MB_AB4 vbn_ab pb_ref vdd   vdd CMOSP W=18u L=1.8u AD=32.4p AS=32.4p PD=39.6u PS=39.6u
MB_AB5 vbn_m  vbn_m  vss   vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MB_AB6 vbn_ab vbn_ab vbn_m vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MAB_N  vgp    vbn_ab vgn   vss CMOSN W=3u  L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MAB_P  vgn    vbp_ab vgp   vdd CMOSP W=9u  L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u

* 6. 限流宽死区 (|Vid| > 0.5 V) 互补压摆率增强器 (SRE)
* (A) 正阶跃检测 (Vin+ - Vin- > +0.5 V -> 下拉 vgn, vgp)
MS_PTN    st_pn    nb_ref vss      vss CMOSN W=3u   L=1.8u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PN1    sp_n     inp    st_pn    vss CMOSN W=3u   L=15.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PN2    vdd      inn    st_pn    vss CMOSN W=12u  L=1.0u  AD=21.6p AS=21.6p PD=27.6u PS=27.6u
MS_PNL    sp_n     pb_ref vdd      vdd CMOSP W=4.5u L=1.8u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PND    sp_n     sp_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PNM    s_dn_g   sp_n   s_dn_lim vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u M=6
MS_PTP    st_pp    pb_ref vdd      vdd CMOSP W=9u   L=1.8u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MS_PP1    sp_p     inn    st_pp    vdd CMOSP W=3u   L=5.0u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PP2    vss      inp    st_pp    vdd CMOSP W=36u  L=1.0u  AD=64.8p AS=64.8p PD=75.6u PS=75.6u
MS_PPL    sp_p     nb_ref vss      vss CMOSN W=3u   L=3.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PPD    sp_p     sp_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_PPM1   sp_p2    sp_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MS_PPM2   sp_p2    sp_p2  vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_PPM3   s_dn_g   sp_p2  s_dn_lim vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_DLIM s_dn_lim pb_ref vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=3
MSRE_D3   s_dn_g   s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_DB   s_dn_g   nb_ref vss      vss CMOSN W=3u   L=7.2u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_DB2  sp_p2    pb_ref vdd      vdd CMOSP W=4.5u L=3.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_DO1  vgn      s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=8
MSRE_DO2  vgp      s_dn_g vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=8

* (B) 负阶跃检测 (Vin- - Vin+ > +0.5 V -> 上推 vgp, vgn)
MS_NTN    st_nn    nb_ref vss      vss CMOSN W=3u   L=1.8u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NN1    sn_n     inn    st_nn    vss CMOSN W=3u   L=15.0u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NN2    vdd      inp    st_nn    vss CMOSN W=12u  L=1.0u  AD=21.6p AS=21.6p PD=27.6u PS=27.6u
MS_NNL    sn_n     pb_ref vdd      vdd CMOSP W=4.5u L=1.8u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_NND    sn_n     sn_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MS_NNM1   sn_n2    sn_n   vdd      vdd CMOSP W=4.5u L=0.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u M=6
MS_NNM2   sn_n2    sn_n2  vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NNM3   s_up_g   sn_n2  s_up_lim vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NTP    st_np    pb_ref vdd      vdd CMOSP W=9u   L=1.8u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MS_NP1    sn_p     inp    st_np    vdd CMOSP W=3u   L=5.0u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NP2    vss      inn    st_np    vdd CMOSP W=36u  L=1.0u  AD=64.8p AS=64.8p PD=75.6u PS=75.6u
MS_NPL    sn_p     nb_ref vss      vss CMOSN W=3u   L=3.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NPD    sn_p     sn_p   vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MS_NPM    s_up_g   sn_p   s_up_lim vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MSRE_ULIM s_up_lim nb_ref vss      vss CMOSN W=3u   L=0.6u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u M=6
MSRE_U3   s_up_g   s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u
MSRE_UB   s_up_g   pb_ref vdd      vdd CMOSP W=4.5u L=3.6u  AD=8.1p  AS=8.1p  PD=12.6u PS=12.6u
MSRE_UB2  sn_n2    nb_ref vss      vss CMOSN W=3u   L=7.2u  AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u
MSRE_UO1  vgp      s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=4
MSRE_UO2  vgn      s_up_g vdd      vdd CMOSP W=9u   L=0.6u  AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=4

* 7. 推挽轨到轨 AB 类输出级 (W/L_p = 150, W/L_n = 50)
MOP out vgp vdd vdd CMOSP W=9u L=0.6u AD=16.2p AS=16.2p PD=21.6u PS=21.6u M=10
MON out vgn vss vss CMOSN W=3u L=0.6u AD=5.4p  AS=5.4p  PD=9.6u  PS=9.6u  M=10

* 8. 对称分裂密勒补偿与调零电阻
CCP vgp rcp 1.8p
RCP rcp out 1000
CCN vgn rcn 1.8p
RCN rcn out 1000
.ends rropamp

* 单位增益瞬态测试示例（3 V 阶跃，CL = 10 pF）
VDD vdd 0 5
VSS vss 0 0
X1 inp out out vdd vss rropamp
CL out 0 10p
VIN inp 0 PWL(0 1.0 19n 1.0 20n 4.0 219n 4.0 220n 1.0 420n 1.0)
.tran 0.2n 420n
.end
```

### 第 4 步 — 直流工作点、功耗预算与小信号校验

在 $V_{DD} = 5\text{ V}$、$V_{CM} = V_{\text{out}} = 2.5\text{ V}$（$C_L = 10\text{ pF}$）下，`ngspice` 测得总静态电流 $I_{DDQ} = 332.3\ \mu\mathrm{A}$、静态功耗 $P_Q = 1.661\text{ mW}$（在 $0\text{–}5\text{ V}$ 全共模范围内 $P_Q \in [1.661, 1.757]\text{ mW}$，均明显低于 $2\text{ mW}$）：

| 电路模块 | 静态电流（$\mu\mathrm{A}$） | $5\text{ V}$ 功耗（mW） | 关键工作点参数 |
|---|---:|---:|---|
| 主偏置基准（`MBN0`、`MBN1/MBP0`） | 20.7 | 0.104 | $I_{\text{ref}} = 10\ \mu\mathrm{A}$ |
| 共模转向开关偏置（`MBS1–MBS4`） | 7.8 | 0.039 | $V_{b,\text{swn}} = 1.17\text{ V}$，$V_{b,\text{swp}} = 3.79\text{ V}$ |
| 互补输入差分对（`MTN0`、`MTP0`） | 41.8 | 0.209 | $g_{mn1} = 219.3\ \mu\mathrm{S}$，$g_{mp1} = 201.1\ \mu\mathrm{S}$，$g_{m1} = 420.4\ \mu\mathrm{S}$ |
| 求和电流镜（`M6P`、`M10N`、`M5P/M8N`） | 47.0 | 0.235 | $I_{M5P} = I_{M8N} = 22.6\ \mu\mathrm{A}$，$R_{o1} = 282\text{ k}\Omega$ |
| Monticelli 偏置支路（`MB_AB1–MB_AB6`） | 21.9 | 0.109 | $V_{bp,ab} = 2.69\text{ V}$，$V_{bn,ab} = 2.12\text{ V}$ |
| SRE 检测支路（助推输出管关断） | 14.4 | 0.072 | $I_{\text{MSRE,DO}} = 7.9\text{ pA}$，$I_{\text{MSRE,UO}} = 4.3\text{ pA}$ |
| AB 类输出级（`MOP`、`MON`） | 178.6 | 0.893 | $g_{mp} = 1.65\text{ mS}$，$g_{mn} = 1.51\text{ mS}$，$g_{m,\text{out}} = 3.16\text{ mS}$，$V_{dsat} \approx 0.19\text{ V}$ |
| **合计** | **332.3** | **1.661** | **与 $-I(V_{DD})$ 吻合误差 $< 0.01\,\%$** |

用仿真提取的小信号参数反算两级公式，与交流仿真高度一致：
- 第一级增益：$A_{v1} = g_{m1}/(g_{ds,5p} + g_{ds,8n}) = 420.4\ \mu\mathrm{S} / (1.77 + 1.78)\ \mu\mathrm{S} = 118.4$（$41.5\text{ dB}$）。
- 第二级增益：$A_{v2} = g_{m,\text{out}}/(g_{ds,op} + g_{ds,on}) = 3.156\text{ mS} / (31.54 + 21.21)\ \mu\mathrm{S} = 59.8$（$35.5\text{ dB}$）。
- 总开环增益预测 $A_{v1} A_{v2} = 7080$（$77.0\text{ dB}$），与交流仿真 $A_0 = 77.22\text{ dB}$ 仅差 $0.2\text{ dB}$。
- 单位增益带宽估算 $g_{m1}/[2\pi(C_{cp} + C_{cn})] = 420.4\ \mu\mathrm{S}/[2\pi(3.6\text{ pF})] = 18.6\text{ MHz}$，与交流仿真 $\text{GBW} = 17.05\text{ MHz}$ 吻合（微小下降源于 `MOP`/`MON` 的 $C_{gd}$ 及有限非主极点）。

### 第 5 步 — 开环频率响应、轨到轨 ICMR 与输出摆幅

为了在输出级不削波的前提下准确测量输入共模范围，开环交流测试台通过带直流电平移位的高阻反馈电阻（`RFB = 100 MΩ`，经 `1 F` 电容交流旁路）将直流输出锁定在 $V_{\text{out}} = 2.5\text{ V}$，同时在 $C_L = 10\text{ pF}$ 下将 $V_{CM}$ 从 $0.00\text{ V}$ 扫描至 $5.00\text{ V}$。输出摆幅则同时由固定 $V_{CM} = 2.5\text{ V}$ 扫描 $V_{\text{out}}$ 测开环增益 $A_0$，以及单位增益直流传输扫描（$0\text{–}5\text{ V}$）加以验证。

![CL = 10 pF 时的开环波特图、轨到轨 ICMR（GBW 与相位裕度随 Vcm 变化）及输出摆幅（A0 随 Vout 变化）仿真曲线](/q/alsim-09-5-06/solution-bode-icmr.zh.svg)

| $V_{CM}$（V） | 工作输入对 | $g_{m1}$（$\mu\mathrm{S}$） | $A_0$（dB） | GBW（MHz） | PM（°） | GM（dB） | $P_Q$（mW） |
|---:|---|---:|---:|---:|---:|---:|---:|
| 0.00 | PMOS（转向增强） | 372.3 | 73.9 | 14.36 | 66.1 | 22.4 | 1.716 |
| 0.50 | PMOS（转向增强） | 376.7 | 74.1 | 14.57 | 65.9 | 22.3 | 1.716 |
| 1.00 | PMOS（转向增强） | 378.8 | 74.3 | 14.67 | 65.8 | 22.3 | 1.735 |
| 1.50 | NMOS + PMOS | 410.6 | 77.0 | 16.71 | 62.4 | 19.6 | 1.663 |
| 2.50 | NMOS + PMOS | 420.4 | 77.2 | 17.05 | 61.9 | 19.5 | 1.661 |
| 3.50 | NMOS + PMOS | 418.4 | 77.3 | 16.97 | 62.1 | 19.7 | 1.661 |
| 4.00 | NMOS（转向增强） | 457.0 | 75.9 | 17.09 | 62.4 | 20.3 | 1.703 |
| 4.50 | NMOS（转向增强） | 456.5 | 75.7 | 16.89 | 62.7 | 20.5 | 1.683 |
| 5.00 | NMOS（转向增强） | 424.8 | 71.7 | 11.28 | 72.4 | 26.2 | 1.682 |

主要结果：
- **输入共模范围（ICMR）：** 覆盖完整 **$0.00\text{–}5.00\text{ V}$（$5.00\text{ V}$）**，直达双电源轨时仍保持 $A_0 \ge 71.7\text{ dB}$、$\text{GBW} \ge 11.28\text{ MHz} > 10\text{ MHz}$、$\text{PM} \ge 61.6^\circ$。
- **输出摆幅（$C_L = 10\text{ pF}$）：**
  - 单位增益直流跟随斜率 $dV_{\text{out}}/dV_{\text{in}} \ge 0.98$（对应 $A_v \ge 49 \approx 34\text{ dB}$，即 $2\,\%$ 静态精度底线）：**$0.070\text{–}4.870\text{ V}$（$4.80\text{ V}$）**。
  - $V_{CM} = 2.5\text{ V}$ 下开环增益 $A_0 \ge 34\text{ dB}$ 范围：**$0.072\text{–}4.933\text{ V}$（$4.86\text{ V}$）**。
  - 输出双管严格饱和区间（$V_{DS,n} \ge V_{DS,\text{sat},n} \approx 0.22\text{ V}$、$V_{SD,p} \ge V_{DS,\text{sat},p} \approx 0.23\text{ V}$，此时 $A_0 \ge 58\text{ dB}$）：**$0.22\text{–}4.77\text{ V}$（$4.55\text{ V}$）**。

### 第 6 步 — 单位增益瞬态阶跃建立响应（$C_L = 10\text{ pF}$）

将运放接成单位增益跟随器并带 $C_L = 10\text{ pF}$ 负载，施加边沿 $1\text{ ns}$ 的小信号（$0.2\text{ V}$）及大信号（$2\text{ V}$、$3\text{ V}$、近轨 $4\text{ V}$）阶跃，同时对比保留 SRE 与移除 SRE（固定尾电流对照）的建立响应。

![CL = 10 pF 下的单位增益 3 V（1.0 至 4.0 V）与 4 V（0.5 至 4.5 V）上升/下降阶跃仿真响应，对比含 SRE 与无 SRE](/q/alsim-09-5-06/solution-step.zh.svg)

| 阶跃激励（$C_L = 10\text{ pF}$，单位增益） | 配置 | $t_s(2\,\%)$（ns） | $t_s(1\,\%)$（ns） | $100\text{ ns}$ 处误差（$\%$） | 压摆率（20–80$\%$，V/$\mu$s） | 超调（$\%$） | 峰值 $I_{DD}$（mA） |
|---|---|---:|---:|---:|---:|---:|---:|
| $0.2\text{ V}$ 上升（$2.4 \to 2.6\text{ V}$） | 含 SRE | 41.7 | 46.1 | 0.30 | 9.5 | 3.6 | 0.39 |
| $0.2\text{ V}$ 下降（$2.6 \to 2.4\text{ V}$） | 含 SRE | 39.3 | 42.7 | 0.30 | 9.7 | 3.5 | 0.39 |
| $2.0\text{ V}$ 上升（$1.5 \to 3.5\text{ V}$） | 含 SRE | 56.7 | 59.3 | 0.03 | 105.3 | 0.3 | 2.16 |
| $2.0\text{ V}$ 下降（$3.5 \to 1.5\text{ V}$） | 含 SRE | 41.5 | 59.3 | 0.01 | 67.4 | 1.6 | 1.44 |
| **$3.0\text{ V}$ 上升（$1.0 \to 4.0\text{ V}$）** | **含 SRE** | **84.4** | **90.0** | **0.30** | **55.6** | **5.2** | **2.23** |
| **$3.0\text{ V}$ 下降（$4.0 \to 1.0\text{ V}$）** | **含 SRE** | **53.5** | **55.5** | **0.21** | **69.8** | **0.9** | **1.90** |
| **$4.0\text{ V}$ 上升（$0.5 \to 4.5\text{ V}$）** | **含 SRE** | **89.1** | **92.1** | **0.29** | **59.7** | **0.5** | **2.32** |
| **$4.0\text{ V}$ 下降（$4.5 \to 0.5\text{ V}$）** | **含 SRE** | **65.3** | **82.1** | **0.32** | **67.0** | **1.0** | **2.06** |
| $3.0\text{ V}$ 上升 / 下降（对照） | 无 SRE | 257.3 / 241.5 | 260.1 / 244.3 | 60.8 / 56.9 | 11.3 / 11.7 | 0.5 / 0.4 | 0.87 / 1.65 |
| $4.0\text{ V}$ 上升 / 下降（对照） | 无 SRE | $> 300$ / $> 300$ | $> 300$ / $> 300$ | 70.1 / 66.9 | 11.3 / 11.7 | — | 0.84 / 1.78 |

对照结果清晰印证了设计机理：
- 无 SRE 时，固定尾电流输入级压摆率仅 $11.3\text{–}11.7\text{ V/}\mu\mathrm{s}$，$100\text{ ns}$ 时残余误差仍高达 $57\text{–}70\,\%$。
- 加入限流宽死区 SRE 后，大阶跃压摆率跃升至 $56\text{–}105\text{ V/}\mu\mathrm{s}$（仅在约 $40\text{–}50\text{ ns}$ 压摆期间抽取 $1.9\text{–}2.3\text{ mA}$ 峰值电流），一旦 $|V_{id}| < 0.5\text{ V}$ 便平滑彻底关断，由高相位裕度线性环路平稳收尾（超调 $\le 5.2\,\%$），所有 $0.2\text{–}4.0\text{ V}$ 阶跃均在 $39\text{–}89\text{ ns}$（$< 100\text{ ns}$）内建立至 $2\,\%$，$3\text{–}4\text{ V}$ 阶跃在 $100\text{ ns}$ 处残余误差 $\le 0.32\,\%$。

### 第 7 步 — 由仿真结果计算 SCORE

将经 `ngspice` AMI C5 BSIM3v3 验证的仿真数据代入题给评分公式：

$$\begin{aligned}
\text{SCORE} &= 20\min\!\left[1, \left(\frac{2}{0.32}\right)^2\right]
+ 20\min\!\left[1, \left(\frac{2\text{ mW}}{1.66\text{ mW}}\right)^2\right]
+ 10\min\!\left[1, \frac{17.05\text{ MHz}}{10\text{ MHz}}\right] \\
&\quad + 20\min\!\left[1, \frac{5.00\text{ V}}{5\text{ V}}\right]
+ 10\min\!\left[1, \frac{4.80\text{ V}}{5\text{ V}}\right] \\
&= 20.00 + 20.00 + 10.00 + 20.00 + 9.60 = \mathbf{79.60\ /\ 80}.
\end{aligned}$$

若输出摆幅按开环 $A_0 \ge 34\text{ dB}$ 范围（$4.86\text{ V}$）计，得 $\text{SCORE} = 79.72/80$；若按输出双管严格饱和区间（$4.55\text{ V}$）计，得 $\text{SCORE} = 79.10/80$。无论采用哪种摆幅判定口径，本设计均在 $2\text{ mW}$ 功耗预算内全面留有余量地满足所有指标。
