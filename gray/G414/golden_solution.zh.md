- **端口参数**：
  - 差模增益：$a_{dm} = -66.7$（理想 1:1 电流镜近似），或 $a_{dm} = -65.7$（计入镜像节点处 $r_{o1}$ 和 $r_{o3}$ 的精确小信号解）。
  - 共模增益：$a_{cm} = +0.660$（忽略 $r_{o1}$ 与镜像误差的常规近似；若进一步取 $G_{m,\mathrm{cm}} \approx 1/r_{o5h}$ 则为 $+0.667$），或 $a_{cm} = +0.650$（精确小信号解）。
  - 差模输出电阻：$R_{od} = 133\ \mathrm{k\Omega}$（更精确为 $133.3\ \mathrm{k\Omega}$）。
  - 共模输出电阻：$R_{oc} = 66.7\ \mathrm{k\Omega}$。
- **网络元件值（[图 2]）**：
  - 两个串联电阻：$R_{od}/2 = 66.7\ \mathrm{k\Omega}$（各一个）。
  - 两个串联受控电压源（按 [图 2] 所示极性）：$a_{dm}v_{id}/2 = -33.3\,v_{id}$（理想近似）或 $-32.8\,v_{id}$（精确值），各一个。
  - 并联支路电阻：$R_{oc}/2 - R_{od}/4 = 33.3\ \mathrm{k\Omega} - 33.3\ \mathrm{k\Omega} = 0\ \Omega$（短路）。
  - 并联支路受控电压源：$a_{cm}v_{ic} = +0.660\,v_{ic}$（理想近似）或 $+0.650\,v_{ic}$（精确值）。

**关键推导概要**：
- **静态工作区与小信号参数**：在 $V_{ic} = 0\ \mathrm{V}$、$V_{tn} = -V_{tp} = 0.6\ \mathrm{V}$、$|V_{ov}| = 0.2\ \mathrm{V}$、$\gamma = 0$（$g_{mb} = 0$）下，输入级节点电位为 $V_{S1,2} = -0.8\ \mathrm{V}$（$V_{DS5} = 0.85\ \mathrm{V} > 0.2\ \mathrm{V}$）及 $V_{D3} = V_{D4} = +0.85\ \mathrm{V}$（$V_{DS1,2} = 1.65\ \mathrm{V} > 0.2\ \mathrm{V}$），输入级饱和（输出静态电平在 $[-1.45\ \mathrm{V}, +1.45\ \mathrm{V}]$ 内时 $M_6$–$M_9$ 均饱和）。尾电流 $I_{D5} = 200\ \mu\mathrm{A}$ 平分得 $I_{D1} = I_{D2} = |I_{D3}| = |I_{D4}| = 100\ \mu\mathrm{A}$，1:1 电流镜给出 $|I_{D6}| = |I_{D8}| = I_{D7} = I_{D9} = 100\ \mu\mathrm{A}$。故 $g_{m1} = g_{m3} = g_{m6} = 2I_D/|V_{ov}| = 1\ \mathrm{mA/V}$，$r_{o1} = r_{o7} = 100\ \mathrm{k\Omega}$，$r_{o3} = r_{o6} = 200\ \mathrm{k\Omega}$，$r_{o5} = 50\ \mathrm{k\Omega}$（半电路尾电阻 $r_{o5h} = 2r_{o5} = 100\ \mathrm{k\Omega}$），每个输出节点对地电阻为 $R = r_{o6}\parallel r_{o7} = 200\ \mathrm{k\Omega}\parallel 100\ \mathrm{k\Omega} = 66.7\ \mathrm{k\Omega}$。
- **差模增益**：差模输入时尾节点为交流地，$M_1$ 从二极管连接的 $M_3$ 抽取约 $i_{d1} \approx g_{m1}v_{id}/2$，由 $M_8$ 镜像推入 $V_{o2}$；$M_2$ 从 $M_4$ 抽取 $-g_{m1}v_{id}/2$，由 $M_6$ 镜像到 $V_{o1}$。故 $v_{o1} \approx -g_{m1}(v_{id}/2)R$、$v_{o2} \approx +g_{m1}(v_{id}/2)R$，得 $a_{dm} \approx -g_{m1}R = -(1\ \mathrm{mA/V})(66.7\ \mathrm{k\Omega}) = -66.7$。计入镜像节点处有限的 $r_{o1}$ 与 $r_{o3}$ 后，节点电阻 $R_{d3} = r_{o1}\parallel r_{o3}\parallel (1/g_{m3}) = 985\ \Omega$，得 $a_{dm} = -g_{m1}g_{m6}R_{d3}R = -65.7$。
- **共模增益**：共模半电路中 $M_1$、$M_2$ 受 $r_{o5h} = 100\ \mathrm{k\Omega}$ 源极负反馈且 $g_{mb} = 0$。常规近似得 $G_{m,\mathrm{cm}} \approx g_{m1}/(1 + g_{m1}r_{o5h}) = 9.90\ \mu\mathrm{A/V}$，对应 $a_{cm} = +G_{m,\mathrm{cm}}R \approx +0.660$（取 $1/r_{o5h} = 10\ \mu\mathrm{A/V}$ 时为 $+0.667$）。精确计入 $r_{o1}$ 与二极管负载 $R_{\mathrm{diode}} = (1/g_{m3})\parallel r_{o3} = 0.995\ \mathrm{k\Omega}$ 得 $i_{d1}/v_{ic} = g_{m1}/[1 + g_{m1}r_{o5h} + (r_{o5h} + R_{\mathrm{diode}})/r_{o1}] = 9.80\ \mu\mathrm{A/V}$，再乘以电流镜传输比 $g_{m6}/(g_{m3} + 1/r_{o3}) = 0.9950$ 得 $G_{m,\mathrm{cm}} = 9.75\ \mu\mathrm{A/V}$、$a_{cm} = +G_{m,\mathrm{cm}}R = +0.650$。$v_{ic}$ 升高时两路 PMOS 镜像输出电流都增大，因此两个输出都升高（$a_{cm} > 0$）。
- **输出电阻**：两输出相互独立（$v_{id} = v_{ic} = 0$ 时 $v_{o1} = R\,i_{o1}$、$v_{o2} = R\,i_{o2}$），代入 $i_{o1} = i_{oc} + i_{od}$、$i_{o2} = i_{oc} - i_{od}$ 直接对照端口模型得 $R_{od}/2 = R \implies R_{od} = 2R = 133\ \mathrm{k\Omega}$ 及 $R_{oc} = R = 66.7\ \mathrm{k\Omega}$，从而并联支路电阻 $R_{oc}/2 - R_{od}/4 = 0\ \Omega$。

## 评分说明

+2：$a_{dm} \approx -65.7$ 至 $-66.7$（精确小信号解 $-65.7$ 或理想电流镜近似 $-66.7$ 均可），$R_{od} \approx 133\ \mathrm{k\Omega}$，$a_{cm} \approx +0.65$ 至 $+0.67$（正号且与 [图 2] 极性一致），$R_{oc} \approx 66.7\ \mathrm{k\Omega}$，并正确给出网络元件值（串联电阻 $R_{od}/2 \approx 66.7\ \mathrm{k\Omega}$、并联电阻 $R_{oc}/2 - R_{od}/4 = 0$，以及与所求增益一致的受控源 $a_{dm}v_{id}/2$ 和 $a_{cm}v_{ic}$）。+1：四个参数的数值大小全部正确，但 $a_{cm}$（或 $a_{dm}$）符号错误，或未给出/未给全网络元件值。0：差模部分（$a_{dm}$、$R_{od}$）正确，但共模部分（$a_{cm}$、$R_{oc}$）错误（例如未计入尾电阻 $r_{o5h}$ 的源极负反馈，或 $R_{oc}$ 错误）。−2（作为事实断言）：将输出电阻误取为二极管连接镜像节点的电阻（约 $1\ \mathrm{k\Omega}$）、因定义错误使 $a_{dm}$ 增大或减小一倍，或声称 $R_{oc} \ne r_{o6}\parallel r_{o7}$ 并断言共模输出电阻很大。
