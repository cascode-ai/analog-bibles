# Detailed solution - G294

A closed-loop gain of 20 dB fixes the feedback factor and hence the low-frequency loop gain $T_0$. A dominant pole $p_D$ is then added so that $|T|$ falls at $-20$ dB/dec from $T_0$ to unity at the first original pole (300 kHz); there the dominant pole gives $-90^\circ$ and the 300-kHz pole about $-45^\circ$, i.e. a $45^\circ$ phase margin. The rule is then checked with the exact loop gain.

### Step 1 — Feedback factor and low-frequency loop gain

A 20-dB closed-loop gain is $A_0=10$. From $A_0=a_0/(1+a_0f)$ with $a_0=5000$:
$$
f=\frac{a_0/A_0-1}{a_0}=\frac{499}{5000}=0.0998,\qquad T_0=a_0f=499 .
$$

### Step 2 — Dominant pole

With frequency-independent $f$, the loop gain is
$$
T(jf_\mathrm{s})=\frac{499}{\left(1+j\dfrac{f_\mathrm{s}}{|p_D|}\right)\left(1+j\dfrac{f_\mathrm{s}}{300\ \mathrm{kHz}}\right)\left(1+j\dfrac{f_\mathrm{s}}{2\ \mathrm{MHz}}\right)\left(1+j\dfrac{f_\mathrm{s}}{25\ \mathrm{MHz}}\right)} .
$$
Between $|p_D|$ and $300\ \mathrm{kHz}$, the $-20\ \mathrm{dB/dec}$ magnitude asymptote is $|T|\approx T_0|p_D|/f_\mathrm{s}$. Setting this asymptote to unity at $|p_1|=300\ \mathrm{kHz}$:
$$
|p_D|=\frac{|p_1|}{T_0}=\frac{300\ \mathrm{kHz}}{499}=601.2\ \mathrm{Hz}\approx600\ \mathrm{Hz}.
$$
This is ten times the unity-gain value ($60\ \mathrm{Hz}$), because the low-frequency loop gain to be rolled off is ten times smaller ($499$ vs. $5000$). (Using the approximation $T_0\approx500$ gives $|p_D|=600\ \mathrm{Hz}$.)

### Step 3 — Exact check

Solving $|T(jf_c)|=1$ with the unrounded asymptotic value $|p_D|=601.2\ \mathrm{Hz}$ gives $f_c=234.7\ \mathrm{kHz}\approx235\ \mathrm{kHz}$ (the actual magnitude at $300\ \mathrm{kHz}$ is about $3.1\ \mathrm{dB}$ below the asymptote, mainly from the $\sqrt{2}$ factor of the $300\ \mathrm{kHz}$ pole). Including all four poles, the loop-gain phase at $f_c=234.7\ \mathrm{kHz}$ is
$$
\angle T(f_c)=-\tan^{-1}\frac{234.7\ \mathrm{kHz}}{601.2\ \mathrm{Hz}}-\tan^{-1}\frac{234.7}{300}-\tan^{-1}\frac{234.7}{2000}-\tan^{-1}\frac{234.7}{25000}=-89.9^\circ-38.0^\circ-6.7^\circ-0.5^\circ=-135.1^\circ,
$$
so $\mathrm{PM}=180^\circ+\angle T(f_c)=44.9^\circ\approx45^\circ$. Note that because $|p_D|$ is ten times larger than in the unity-gain case, the dominant pole contributes $-89.85^\circ$ rather than a full $-90^\circ$. Solving the exact four-pole equations $|T(jf_c)|=1$ and $\angle T(jf_c)=-135^\circ$ simultaneously yields $f_c=233.9\ \mathrm{kHz}$ (where $|p_D|$ contributes $-89.85^\circ$ and the three original poles contribute $-45.15^\circ$) and $|p_D|=598.4\ \mathrm{Hz}\approx598\ \mathrm{Hz}$. (If one approximates the dominant-pole phase as exactly $-90^\circ$ and sets the three original poles to $-45^\circ$, crossover shifts to $232.9\ \mathrm{kHz}$ and $|p_D|=594.9\ \mathrm{Hz}\approx595\ \mathrm{Hz}$, whose actual four-pole phase margin is $45.1^\circ$.)

### Step 4 — Bandwidth with feedback

The closed-loop gain is $A=\dfrac1f\cdot\dfrac{T}{1+T}$: it stays near $A_0=10\approx1/f$ while $|T|\gg1$ and rolls off with $|T|$ above crossover. The bandwidth is therefore approximately the unity-loop-gain frequency, nominally $|p_1|=300\ \mathrm{kHz}$ (exact crossover $235\ \mathrm{kHz}$ for $|p_D|=601.2\ \mathrm{Hz}$, or $234\ \mathrm{kHz}$ for $|p_D|=598.4\ \mathrm{Hz}$); because of the $45^\circ$ phase margin, the closed-loop magnitude peaks by about $2.4\ \mathrm{dB}$ near $238\ \mathrm{kHz}$ and reaches $-3\ \mathrm{dB}$ near $400\ \mathrm{kHz}$ ($399.5\ \mathrm{kHz}$ at $|p_D|=601.2\ \mathrm{Hz}$, or $398.2\ \mathrm{kHz}$ at $|p_D|=598.4\ \mathrm{Hz}$). This is the same bandwidth as in the unity-gain case, and ten times the roughly $30\ \mathrm{kHz}$ nominal bandwidth that an amplifier compensated for unity gain ($|p_D|=60\ \mathrm{Hz}$) would give at a gain of 10. Result: $|p_D|\approx600\ \mathrm{Hz}$ ($598\ \mathrm{Hz}$ for exact $45^\circ$ PM), bandwidth $\approx300\ \mathrm{kHz}$ nominally (crossover $\approx235\ \mathrm{kHz}$; closed-loop $-3\ \mathrm{dB}$ $\approx400\ \mathrm{kHz}$).
