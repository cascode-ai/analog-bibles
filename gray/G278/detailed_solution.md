# Detailed solution - G278

The output (source of the follower) is connected straight back to the inverting input, so the feedback network is a wire: the loop senses the output voltage (shunt) and subtracts it in series with the input (series). This is series–shunt feedback with $f=1$ and no loading by the feedback network. The basic amplifier is the op amp followed by the NMOS source follower, including the body effect.

### Step 1 — Small-signal parameters of the follower

From the square law in saturation, $g_m=\sqrt{2k'(W/L)I_D}=\sqrt{2(180\ \mu\mathrm{A/V^2})(100)(0.5\ \mathrm{mA})}=4.2426\ \mathrm{mS}\approx 4.243\ \mathrm{mS}$. Even though $V_{SB}=0$ at the dc operating point, the body is tied to ac ground ($v_{bs}=-v_o$), so the small-signal body transconductance $g_{mb}=g_m\gamma/(2\sqrt{2|\phi_f|+V_{SB}})$ is nonzero:

$$
g_{mb}=\frac{(4.2426\ \mathrm{mS})(0.3\ \mathrm{V^{1/2}})}{2\sqrt{0.6\ \mathrm{V}}}=0.8216\ \mathrm{mS}\approx 0.822\ \mathrm{mS},\qquad \frac{1}{g_m+g_{mb}}=197.46\ \Omega\approx 197.5\ \Omega .
$$

With the body grounded, $r_o=\infty$, and an ideal current-source load ($i_d=0$ ac), KCL at the source gives $g_m(v_g-v_o)-g_{mb}v_o=0$, so the source follower has open-circuit voltage gain $v_o/v_g=g_m/(g_m+g_{mb})=0.83777\approx 0.8378$ and output resistance $1/(g_m+g_{mb})=197.5\ \Omega$.

### Step 2 — Feedback network and basic amplifier

For series–shunt two-port analysis, the feedback network (the direct wire from $v_o$ to the inverting input) is described by $h$-parameters:
- Shorting the output ($v_{2f}=0$) grounds the inverting input, so $h_{11f}=v_{1f}/i_{1f}\big|_{v_{2f}=0}=0$ (zero series loading at the input).
- Opening the feedback input port ($i_{1f}=0$) leaves zero current in the wire, so $h_{22f}=i_{2f}/v_{2f}\big|_{i_{1f}=0}=0$ (zero shunt loading at the output) and $f=h_{12f}=v_{1f}/v_{2f}\big|_{i_{1f}=0}=1$.
- Forward signal transmission through the feedback wire is $h_{21f}=-1$, which is negligible compared with $|h_{21a}|=g_m a_v R_i\approx 4.24\times 10^6$ (while $h_{12a}=0$), so the unilateral two-port approximation is virtually exact.

Let $v_x=v_+-v_-$ denote the op amp's differential input voltage across $R_i$. Because the MOS gate draws zero low-frequency current ($i_g=0$), there is no voltage drop across $R_o$ and the op amp's output voltage $a_v v_x$ appears directly at the gate ($v_g=a_v v_x$):

$$
a=a_v\,\frac{g_m}{g_m+g_{mb}}=(1000)(0.83777)=837.8\approx 838 .
$$

### Step 3 — Loop gain and closed-loop gain

Using unrounded intermediate values,

$$
T=af=837.8\approx 838,\qquad \frac{v_o}{v_i}=\frac{a}{1+T}=\frac{837.77}{838.77}=0.99881\approx 0.9988,
$$

corresponding to a gain error of $1/(1+T)=0.119\%\approx 0.12\%$.

### Step 4 — Input and output resistances

The input loop of the loaded basic amplifier contains only $R_{ia}=R_i+h_{11f}=R_i=1\ \mathrm{M\Omega}$. Series mixing multiplies it by $1+T$:

$$
R_{in}=R_{ia}(1+T)=(1\ \mathrm{M\Omega})(838.77)=838.8\ \mathrm{M\Omega}\approx 839\ \mathrm{M\Omega}.
$$

The output resistance of the loaded basic amplifier is that of the follower alone, $R_{oa}=1/(g_m+g_{mb})=197.46\ \Omega$ ($R_o$ is in series with the open-circuited gate and does not appear at the source, and $h_{22f}=0$). Shunt sampling divides it by $1+T$:

$$
R_{out}=\frac{R_{oa}}{1+T}=\frac{197.46\ \Omega}{838.77}=0.2354\ \Omega\approx 0.235\ \Omega .
$$

As a check, neglecting the body effect ($g_{mb}=0$) would give $T=1000$, $v_o/v_i=1000/1001=0.9990$, $R_{in}=1.001\ \mathrm{G\Omega}\approx 1.00\ \mathrm{G\Omega}$, and virtually the same output resistance $(1/g_m)/1001=235.70\ \Omega/1001=0.2355\ \Omega\approx 0.235\ \Omega$, since $R_{out}=1/[g_m(1+a_v)+g_{mb}]$ and $g_{mb}\ll a_v g_m$.
