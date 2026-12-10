# Detailed solution - R231

### Current split under the all-saturated assumption

From Table 2.1 (`TOX = 9e-9 m`, `UO = 350 / 100 cm^2/V/s`) with $\varepsilon_{ox}=3.9\varepsilon_0$, the gate-oxide capacitance per unit area is $C_{ox}=\varepsilon_{ox}/t_{ox}\approx3.84\times10^{-3}\ \mathrm{F/m^2}$, giving $\mu_n C_{ox}\approx134.3\approx134\ \mu\mathrm{A/V^2}$ and $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$. Following the textbook convention for unlabeled devices in Fig. 5.8, take $M_1,M_2$ at $(W/L)_N=10/0.5=20$ and $M_3$–$M_6$ as well as the diode-connected PMOS reference at $(W/L)_P=10/0.5=20$, with standard CMOS bulk ties (NMOS bulks grounded, PMOS bulks at $V_{DD}=3\ \mathrm{V}$). The nominal device coefficients are $\beta_n=\mu_n C_{ox}(W/L)_N=(134\ \mu\mathrm{A/V^2})(20)=2.68\ \mathrm{mA/V^2}$ and $\beta_p=\mu_p C_{ox}(W/L)_P=(38.4\ \mu\mathrm{A/V^2})(20)=0.768\ \mathrm{mA/V^2}$. First assume all transistors operate in saturation (checked in the final section). With $\lambda=0$ and matched gate-source voltages, the saturated mirror currents scale with $W/L$. The reference PMOS carries $I_B$, as do the equal-sized $M_5$ and $M_6$. The matched, balanced pair splits the tail current equally. Subtract the mirrored PMOS current at each drain to find the diode current:
$$
I_T=5I_{REF}=500\ \mu\mathrm A,\quad I_B=2I_{REF}=200\ \mu\mathrm A,\quad
I_{D1}=I_{D2}=I_T/2,\quad I_{D3}=I_{D4}=I_T/2-I_B=50\ \mu\mathrm A.
$$

### Source voltage and diode drain voltages

The input sources are at P and their bulks are grounded, so $V_{SB1}=V_P$. The saturation square law gives the overdrive $\sqrt{2(I_T/2)/\beta_n}=0.43193\ \mathrm{V}$. Then apply the body-effect law to the input threshold:
$$
V_{TH1}(V_P)=V_{TH0}+\gamma\big(\sqrt{2|\phi_F|+V_P}-\sqrt{2|\phi_F|}\big),\qquad
V_P=V_{in,CM}-V_{TH1}(V_P)-\sqrt{\frac{2(I_T/2)}{\beta_n}}.
$$
Substituting the input common-mode level, the overdrive and the device data gives

$$
V_P=1.3\ \mathrm{V}-0.7\ \mathrm{V}-0.431934\ \mathrm{V}
 -(0.45\ \mathrm{V}^{1/2})\big(\sqrt{0.9\ \mathrm{V}+V_P}-\sqrt{0.9\ \mathrm{V}}\big).
$$

Set $u=\sqrt{0.9\ \mathrm{V}+V_P}$, so that $V_P=u^2-0.9\ \mathrm{V}$. Collecting the terms in $u$ gives the quadratic

$$
u^2+(0.45\ \mathrm{V}^{1/2})u
=0.9\ \mathrm{V}+1.3\ \mathrm{V}-0.7\ \mathrm{V}-0.431934\ \mathrm{V}
 +(0.45\ \mathrm{V}^{1/2})\sqrt{0.9\ \mathrm{V}}
\simeq1.49497\ \mathrm{V}.
$$

The definition of $u$ selects the positive root:

$$
u\simeq\frac{-0.45\ \mathrm{V}^{1/2}+\sqrt{(0.45\ \mathrm{V}^{1/2})^2+4(1.49497\ \mathrm{V})}}{2}
\simeq1.01822\ \mathrm{V}^{1/2},\qquad
V_P=u^2-0.9\ \mathrm{V}\simeq0.13677\ \mathrm{V}.
$$

Putting this $V_P$ back into the body-effect law gives $V_{TH1}\simeq0.73129\ \mathrm{V}$.

The PMOS source and bulk are both at $V_{DD}$. Inverting the saturated diode square law gives
$$
V_D=V_{DD}-|V_{THP}|-\sqrt{\frac{2I_D}{\beta_p}}.
$$
At $I_D=200\ \mu\mathrm A$, the PMOS reference has overdrive $\sqrt{2(0.200\ \mathrm{mA})/(0.768\ \mathrm{mA/V^2})}=0.72169\ \mathrm{V}$, hence $V_{D,\mathrm{ref}}=1.47831\ \mathrm{V}$. At $I_D=50\ \mu\mathrm A$, the same relation gives overdrive $0.36084\ \mathrm{V}$ and $V_{D3}=V_{D4}=1.83916\ \mathrm{V}$.

### Check saturation and solve for a triode tail

Both the tail and the two-times NMOS have the overdrive of $M_0$, namely $u_0=\sqrt{2I_{REF}/\beta_n}=0.27318\ \mathrm{V}$. The two-times NMOS has $V_{DS}=1.47831\ \mathrm{V}$, so it is saturated. Each input has $V_{DS}\approx1.702\ \mathrm{V}>0.43193\ \mathrm{V}$, and each PMOS mirror output has $V_{SD}=1.161\ \mathrm{V}>0.722\ \mathrm{V}$. The diode-connected devices are saturated when on. However, the tail has $V_{DS}=V_P=0.13677\ \mathrm{V}<u_0$. The all-saturated voltages therefore represent the textbook first-order assumption, whereas the region check shows the tail actually operates in triode.

Keeping the other devices saturated, use the tail triode law and the saturated input law together:
$$
I_T=5\beta_n\left(u_0V_P-\frac{V_P^2}{2}\right),\qquad
\frac{I_T}{2}=\frac{\beta_n}{2}[V_{in,CM}-V_P-V_{TH1}(V_P)]^2.
$$
The physical root is $V_P=0.16547\ \mathrm{V}<u_0$, giving $I_T=422.27\ \mu\mathrm A$. The branch current difference $I_T/2-I_B$ is $11.13\ \mu\mathrm A$, giving $V_{D3}=V_{D4}=2.02972\ \mathrm{V}$. Here the input and PMOS mirror outputs still have $V_{DS1}\approx1.864\ \mathrm{V}>0.397\ \mathrm{V}$ and $V_{SD5}\approx0.970\ \mathrm{V}>0.722\ \mathrm{V}$, respectively. The separate reference branch is unchanged.
