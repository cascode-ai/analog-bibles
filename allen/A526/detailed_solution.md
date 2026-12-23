# Detailed solution - A526

In a flash converter all $2^N - 1$ comparators operate in parallel, so the conversion rate is limited by the slowest comparator decision, which occurs for the smallest overdrive. Determine the worst-case overdrive from the ideal resistor ladder in [Fig. 1], compute the time required for the comparator's single-pole step response to traverse half of its $1\ \mathrm{V}$ binary swing, and check whether slewing limits either this slowest comparator or any comparator with a larger overdrive.

### Step 1 — Worst-case overdrive

In [Fig. 1], the sampled input $v^*_{in}$ drives the non-inverting (`+`) terminal of each comparator and the resistor-ladder tap $V_i$ drives the inverting (`−`) terminal, so comparator $i$ sees the differential input $v_{id,i} = v^*_{in} - V_i$. For a 6-bit converter with $V_{REF} = 5\ \mathrm{V}$ and an ideal equal-step resistor ladder,

$$
1\ \mathrm{LSB} = \frac{V_{REF}}{2^6} = \frac{5\ \mathrm{V}}{64} = 78.125\ \mathrm{mV}.
$$

The ladder taps sit at the code transitions, and the converter must resolve an input as close as half an LSB to a tap (an input at the middle of a code, midway between adjacent taps). The smallest overdrive a comparator must resolve is therefore

$$
|v^*_{in} - V_i| = \tfrac12\ \mathrm{LSB} = \frac{5\ \mathrm{V}}{128} = 39.0625\ \mathrm{mV} \approx 39.1\ \mathrm{mV}.
$$

### Step 2 — Linear single-pole response

Each comparator has dc gain $A_0 = 10^4$, dominant pole $\omega_p = 10^3\ \mathrm{rad/s}$ (time constant $\tau_c = 1/\omega_p = 1\ \mathrm{ms}$), and binary output levels $V_{OH} = 1\ \mathrm{V}$ and $V_{OL} = 0\ \mathrm{V}$. Starting from the initial state $0\ \mathrm{V}$ with positive worst-case overdrive $v^*_{in} - V_i = +5/128\ \mathrm{V}$, the unclipped linear single-pole step response is

$$
v_{out}(t) = A_0\left(1 - e^{-\omega_p t}\right)(v^*_{in} - V_i)
= (10^4)\left(\frac{5\ \mathrm{V}}{128}\right)\left(1 - e^{-10^3 t}\right)
= 390.625\ \mathrm{V}\left(1 - e^{-10^3 t}\right),
$$

until the output clips at $1\ \mathrm{V}$ (a downward $1\ \mathrm{V} \to 0\ \mathrm{V}$ transition with $-0.5\ \mathrm{LSB}$ overdrive is symmetric and yields the same delay). Setting $v_{out}(T)$ to halfway ($0.5\ \mathrm{V}$) gives

$$
1 - e^{-10^3 T} = \frac{0.5\ \mathrm{V}}{390.625\ \mathrm{V}} = 0.00128
\;\Longrightarrow\;
T = -\frac{\ln(1 - 0.00128)}{10^3\ \mathrm{s^{-1}}} = 1.2808\ \mu\mathrm{s} \approx 1.281\ \mu\mathrm{s}.
$$

Equivalently, in terms of the comparator input resolution $V_{in(\min)} = (V_{OH} - V_{OL})/A_0 = 1\ \mathrm{V}/10^4 = 0.1\ \mathrm{mV}$ and overdrive factor $k = |v^*_{in} - V_i|/V_{in(\min)} = 39.0625/0.1 = 390.625$,

$$
T = \tau_c\ln\!\left(\frac{2k}{2k - 1}\right) = (1\ \mathrm{ms})\ln\!\left(\frac{781.25}{780.25}\right) = 1.281\ \mu\mathrm{s}.
$$

Because $0.00128 \ll 1$, the output rises nearly linearly across the $0.5\ \mathrm{V}$ half-swing, $v_{out}(t) \approx A_0\omega_p(v^*_{in} - V_i)\,t$, i.e., gain–bandwidth product times overdrive (referencing the linear zero-input point to the midpoint $0.5\ \mathrm{V}$ instead of $0\ \mathrm{V}$ gives $\tau_c\ln[(2k+1)/(2k)] = 1.279\ \mu\mathrm{s}$, differing by only $0.13\%$).

### Step 3 — Slew-rate check

The steepest slope of the linear response occurs at $t = 0$:

$$
\left.\frac{dv_{out}}{dt}\right|_{\max} = A_0\omega_p|v^*_{in} - V_i| = (10^7\ \mathrm{s^{-1}})(39.0625\ \mathrm{mV}) = 3.91 \times 10^5\ \mathrm{V/s} = 0.391\ \mathrm{V/\mu s}.
$$

This is well below the $3\ \mathrm{V/\mu s}$ slew rate (equivalently, $3\ \mathrm{V/\mu s} \times 1.281\ \mu\mathrm{s} = 3.84\ \mathrm{V} \gg 0.5\ \mathrm{V}$), so the worst-case comparator does not slew. Slewing only begins for comparators whose overdrive exceeds

$$
V_{in,\mathrm{slew}} = \frac{SR}{A_0\omega_p} = \frac{3 \times 10^6\ \mathrm{V/s}}{10^7\ \mathrm{s^{-1}}} = 0.3\ \mathrm{V}\quad(3.84\ \mathrm{LSB}),
$$

and those slewing comparators cross the $0.5\ \mathrm{V}$ midpoint in only $t_{p,\mathrm{SR}} = 0.5\ \mathrm{V}/(3\ \mathrm{V/\mu s}) = 0.167\ \mu\mathrm{s} \ll 1.281\ \mu\mathrm{s}$. Thus slew rate does not limit the converter.

### Step 4 — Maximum conversion rate

$$
f_{\max} = \frac{1}{T} = \frac{1}{1.2808\ \mu\mathrm{s}} \approx 0.781 \times 10^6\ \mathrm{samples/s} \approx 0.78 \times 10^6\ \mathrm{samples/s}.
$$

With a $1\ \mathrm{LSB}$ ($78.125\ \mathrm{mV}$) overdrive instead, the conversion time would halve to about $0.640\ \mu\mathrm{s}$ ($1.56\ \mathrm{MS/s}$); the $0.5\ \mathrm{LSB}$ case is the worst case and sets the maximum conversion rate.
