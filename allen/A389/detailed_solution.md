# Detailed solution - A389

The single dominant pole is set by the output resistance and the load. To decide between linear response and slewing, compare the largest slope the linear response would demand with the slew rate the folded cascode can deliver; then evaluate the delay with the applicable model.

### Step 1 — Dominant pole

With all other poles far away, the output node alone sets the response:

$$
p_1=-\frac1{R_{out}C_L}=-\frac1{(7.44\ \mathrm{M\Omega})(5\ \mathrm{pF})}=-\frac1{37.2\ \mu\mathrm s}=-2.69\times10^4\ \mathrm{rad/s},
\qquad f_1=\frac{|p_1|}{2\pi}=4.28\ \mathrm{kHz}.
$$

### Step 2 — Available slew rate

In the folded cascode the n-channel pair's drain currents are subtracted from the p-channel folding sources $I_4=I_5=125\ \mu$A at the two folding nodes. A large differential input steers the whole tail current $I_3=100\ \mu$A to one side, so one cascode branch carries $125\ \mu\mathrm A$ and the other $125-100=25\ \mu$A. The cascode current-mirror load turns this imbalance into an output current of $I_3=100\ \mu$A in either direction:

$$
SR=\frac{I_3}{C_L}=\frac{100\ \mu\mathrm A}{5\ \mathrm{pF}}=20\ \mathrm{V/\mu s}.
$$

Even the most pessimistic reading, in which only the 25 µA of the starved branch drives the load, gives 5 V/µs.

### Step 3 — Linear or slewing for a 10-mV step

Starting from one output rail (say $V_{OL}=0.5\ \mathrm V$), the linear single-pole output change for a $10\ \mathrm{mV}$ input step is $\Delta v_{out}(t)=A_v(0)V_{in}(1-e^{-t/\tau})$ with $\tau=37.2\ \mu$s, which has its largest slope at $t=0$:

$$
\left.\frac{dv_{out}}{dt}\right|_{\max}=A_v(0)V_{in}|p_1|=\frac{A_v(0)V_{in}}{\tau}=\frac{(3678)(10\ \mathrm{mV})}{37.2\ \mu\mathrm s}=0.989\ \mathrm{V/\mu s}\approx0.99\ \mathrm{V/\mu s}.
$$

Supplying this slope into $C_L=5\ \mathrm{pF}$ takes only

$$
I_{\mathrm{req}}=C_L\left.\frac{dv_{out}}{dt}\right|_{\max}=\frac{A_v(0)V_{in}}{R_{out}}=\frac{(3678)(10\ \mathrm{mV})}{7.44\ \mathrm{M\Omega}}=4.94\ \mu\mathrm A,
$$

far below the $100\ \mu\mathrm A$ available (and below even $25\ \mu\mathrm A$), so the response is linear (no slewing).

### Step 4 — Propagation delay

The resolution is $V_{in}(\min)=1.5\ \mathrm V/3678=0.408$ mV, so the input step is $k=V_{in}/V_{in}(\min)=24.52$ times the resolution. To reach the midpoint ($1.25\ \mathrm V$), the output must move half its swing, $0.75\ \mathrm V$, which is a fraction $1/(2k)$ of the unclipped final change $A_v(0)V_{in}=36.78\ \mathrm V$:

$$
1-e^{-t_p/\tau}=\frac{1}{2k}
\quad\Rightarrow\quad
t_p=\tau\ln\frac{2k}{2k-1}=(37.2\ \mu\mathrm s)\ln\frac{49.04}{48.04}=(37.2\ \mu\mathrm s)(0.02060)=0.766\ \mu\mathrm s\approx0.77\ \mu\mathrm s .
$$

Because only the first 2.04% of the exponential is used, the slope barely changes, and $t_p\approx0.75\ \mathrm V/(0.989\ \mathrm{V/\mu s})=0.76\ \mu$s confirms the result.
