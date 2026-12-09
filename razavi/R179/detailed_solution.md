# Detailed solution - R179

### Branch currents and model

At balance the matched NMOS pair splits $I_{SS}$ equally. The bias target is $I_{D5}=I_{D6}=0.8(I_{SS}/2)=0.40\ \mathrm{mA}$. By KCL the diode-connected $M_3$ carries $I_{D3}=I_{SS}/2-I_{D5}=0.10\ \mathrm{mA}$, and $M_4$ carries the same current.

Under standard PMOS biasing, the sources and bulks are tied to $V_{DD}$ (no body effect). From Table 2.1 ($\mu_p=100\ \mathrm{cm^2/(V\cdot s)}$, $t_{ox}=9\ \mathrm{nm}$), $C_{ox}=\varepsilon_{ox}/t_{ox}=3.9(8.854\times10^{-12}\ \mathrm{F/m})/(9\times10^{-9}\ \mathrm{m})\approx3.84\ \mathrm{fF/\mu m^2}$, so $\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$ and $\beta_p=\mu_p C_{ox}(W/L)=(38.4\ \mu\mathrm{A/V^2})(100)=3.84\ \mathrm{mA/V^2}$. Using positive PMOS voltage and current magnitudes, start with the saturation square law without channel-length modulation:

$$
I_D=\tfrac12\beta_p V_{ov}^2,\qquad
V_{ov}=V_{SG}-|V_{TH}|,\qquad V_{SD}\ge V_{ov}>0.
$$

### Gate bias and saturation check

Invert the current relation to find the overdrive and then refer the gate voltage to ground:

$$
\begin{aligned}
V_{ov5}&=\sqrt{\frac{2I_{D5}}{\beta_p}}
=\sqrt{\frac{2(0.40\ \mathrm{mA})}{3.84\ \mathrm{mA/V^2}}}=0.456\ \mathrm{V},\\
V_{SG5}&=|V_{TH}|+V_{ov5}=1.256\ \mathrm{V},\\
V_b&=V_{DD}-V_{SG5}\approx 1.744\ \mathrm{V}.
\end{aligned}
$$

The drain of $M_5$ is also the gate and drain of $M_3$. Hence $V_{SD5}=V_{SG3}=|V_{TH}|+\sqrt{2I_{D3}/\beta_p}\approx 1.028\ \mathrm{V}$. This exceeds $V_{ov5}=0.456\ \mathrm{V}$, and the right side passes the same check.

### Channel-length modulation correction from Table 2.1

Including the Table 2.1 parameter $\lambda_p=0.2\ \mathrm{V^{-1}}$ and using the preceding drain voltage as a first estimate, the current law is $I_{D5}=\tfrac12\beta_p V_{ov5}^2(1+\lambda_p V_{SD5})$. It gives

$$
V_{ov5}\approx\sqrt{\frac{2(0.40\ \mathrm{mA})}{(3.84\ \mathrm{mA/V^2})[1+(0.2\ \mathrm{V^{-1}})(1.028\ \mathrm{V})]}}
=0.416\ \mathrm{V},\qquad V_b\approx 1.78\ \mathrm{V}.
$$

Solving $M_3$ and $M_5$ simultaneously with $\lambda_p=0.2\ \mathrm{V^{-1}}$ gives $V_{SD5}=1.008\ \mathrm{V}$, $V_{ov5}=0.416\ \mathrm{V}$, and $V_b=1.784\ \mathrm{V}$, still $1.78\ \mathrm{V}$ to two decimal places. The modulation factor raises the current at a given overdrive, so the required overdrive decreases and the gate bias increases.
