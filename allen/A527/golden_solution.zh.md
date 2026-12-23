$N = 7$ 位（1 LSB = 3 V/128 = 23.4 mV）；8 位（11.7 mV）则不够。

- 达到 5 V 满摆幅所需的过驱动：5 V/1000 = 5 mV。
- 折算到输入端的共模误差：$A_{cm}v_{cm}/1000$，最大为 4 V/1000 = 4 mV（$v_{cm} = 4\ \mathrm{V}$ 时），最坏情况下与判决方向相反。
- 最坏情况（$+5\ \mathrm{V}$ 判决）：$1000(0.5\,\mathrm{LSB}) - 4\ \mathrm{V} \ge 5\ \mathrm{V}$，即 $0.5\ \mathrm{LSB} \ge 5\ \mathrm{mV} + 4\ \mathrm{mV} = 9\ \mathrm{mV}$，因此 $1\ \mathrm{LSB} \ge 18\ \mathrm{mV}$。（在该不对称传输模型下，$0\ \mathrm{V}$ 判决仅需 $1000(-0.5\,\mathrm{LSB}) + 4\ \mathrm{V} \le 0\ \mathrm{V}$，即 $0.5\ \mathrm{LSB} \ge 4\ \mathrm{mV}$、$1\ \mathrm{LSB} \ge 8\ \mathrm{mV}$，因此由 $+5\ \mathrm{V}$ 方向主导。）
- $3\ \mathrm{V}/2^N \ge 18\ \mathrm{mV} \implies 2^N \le 166.7 \implies N = 7$。

## 评分说明

+2：由 $0.5\ \mathrm{LSB} \ge 5\ \mathrm{mV}$（满摆幅）$+ 4\ \mathrm{mV}$（$v_{cm} = 4\ \mathrm{V}$ 时折算到输入端的最坏情况共模误差）得到 $1\ \mathrm{LSB} \ge 18\ \mathrm{mV}$，并由此求得 $N = 7$。+1：得出 $N = 7$ 但界限说明较笼统，或得出正确界限（$1\ \mathrm{LSB} \ge 18\ \mathrm{mV}$）但在求取整数 $N$ 时出现舍入笔误。0：其余方法正确但只计入两种误差机制之一（例如仅计共模误差 $4\ \mathrm{mV} \le 0.5\ \mathrm{LSB}$ 或仅计满摆幅 $5\ \mathrm{mV} \le 0.5\ \mathrm{LSB}$，给出推导并得 $N = 8$）；或违背题设最坏情况符号要求、允许共模项在某一判决方向上起帮助作用而得 $N = 8$。−2（作为事实断言）：得出 $N = 9$ 或更高（例如按电源中点翻转点论证得到 1.5 mV 误差）、声称共模增益不限制分辨率，或使用错误的 LSB 满量程（例如用 $5\ \mathrm{V}$ 代替 $3\ \mathrm{V}$ 作为满量程并得到不同的 $N$）。
