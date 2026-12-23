# Detailed solution - R718

**Approach.** Each bond wire returns its current through the ground plane, which by image theory can be replaced by an image wire carrying the opposite current at the same distance below the plane. The mutual inductance per unit length is the magnetic flux that wire 1 (with its image) links through wire 2's circuit, per ampere; multiply it by the $4\ \mathrm{mm}$ length.

### Step 1 — Geometry and image theory

With the ground plane at $y = 0$, wire 1 is centered at $(0, h)$ and wire 2 at $(d, h)$, with $h = 5\ \mathrm{mm}$ and $d = 1\ \mathrm{mm}$. A current $I$ in wire 1 produces above the plane the same magnetic field as wire 1 plus an **image** at $(0, -h)$ carrying $-I$. The distances from wire 2 to wire 1 ($r_1$) and to the image ($r_1'$) are

$$r_1 = d = 1\ \mathrm{mm}, \qquad r_1' = \sqrt{d^2 + (2h)^2} = \sqrt{1^2 + 10^2}\ \mathrm{mm} = \sqrt{101}\ \mathrm{mm} \approx 10.05\ \mathrm{mm}.$$

### Step 2 — Mutual inductance per unit length

The flux per unit length $\Phi'$ through wire 2's loop (wire 2 and its return in the ground plane) is the difference of the magnetic vector potential $A_z$ between wire 2 and the plane. For an infinitely long wire carrying current $I$ in the $+z$ direction, $A_z = -[\mu_0 I/(2\pi)]\ln r + C$ (with $C$ a constant; for round wires with cylindrically symmetric current and radius $a \ll d, h$, the average of $\ln r$ over wire 2's cross-section equals its center value, so the wire radius does not enter $M'$). Combining wire 1 and its image at any point $P$ at distances $\rho_1$ from wire 1 and $\rho_1'$ from the image gives

$$A_z(P) = \frac{\mu_0 I}{2\pi}\left(-\ln \rho_1 + \ln \rho_1'\right) = \frac{\mu_0 I}{2\pi}\ln\frac{\rho_1'}{\rho_1},$$

which vanishes everywhere on the plane $y = 0$ (where $\rho_1 = \rho_1'$). Evaluating at wire 2 ($\rho_1 = r_1 = d$, $\rho_1' = r_1' = \sqrt{d^2 + (2h)^2}$) gives

$$M' = \frac{\Phi'}{I} = \frac{A_z(d, h) - A_z(d, 0)}{I} = \frac{\mu_0}{2\pi}\ln\frac{\sqrt{d^2 + (2h)^2}}{d} = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right].$$

With $\mu_0/(4\pi) = 10^{-7}\ \mathrm{H/m} = 0.1\ \mathrm{nH/mm}$:

$$
\begin{aligned}
\frac{2h}{d} &= \frac{10\ \mathrm{mm}}{1\ \mathrm{mm}} = 10,\\
1 + \left(\frac{2h}{d}\right)^2 &= 1 + 100 = 101,\\
\ln 101 &\approx 4.6151,\\
M' &= (0.1\ \mathrm{nH/mm})\ln 101 \approx 0.4615\ \mathrm{nH/mm}.
\end{aligned}
$$

The wires are much closer to each other ($d = 1\ \mathrm{mm}$) than a wire is to its image ($2h = 10\ \mathrm{mm}$), so the image only weakly cancels wire 1's field at wire 2 and the coupling is strong. Since $2h \gg d$, $M' \approx [\mu_0/(2\pi)]\ln(2h/d) = 0.2\ln 10\ \mathrm{nH/mm} \approx 0.4605\ \mathrm{nH/mm}$, nearly the same.

### Step 3 — Total mutual inductance

With end effects neglected, for $\ell = 4\ \mathrm{mm}$ (keeping unrounded intermediate precision):

$$M = M'\ell = (0.1\ \mathrm{nH/mm})\ln(101)\times 4\ \mathrm{mm} \approx 1.846\ \mathrm{nH} \approx 1.85\ \mathrm{nH}.$$

(With the $2h \gg d$ approximation $0.2\ln(2h/d)$: $0.2\ln(10)\times 4\ \mathrm{nH} \approx 1.842\ \mathrm{nH} \approx 1.84\ \mathrm{nH}$.)

A bond wire's self-inductance is roughly $1\ \mathrm{nH/mm}$, so $0.46\ \mathrm{nH/mm}$ of mutual inductance means strong coupling: a fast current in one wire induces a large voltage in the other.

**Validity.** The infinite-wire model is what the problem prescribes. For $4\ \mathrm{mm}$ wires at a height of $5\ \mathrm{mm}$ the ends matter in reality: a finite-length (Neumann-integral) estimate for the parallel horizontal wire segments and their images gives roughly half this value (about $0.89\ \mathrm{nH} \approx 0.9\ \mathrm{nH}$); the long-wire result is an upper estimate for the horizontal-run coupling.

### Result

Using image theory for long wires above a perfect ground plane,

$$M = \frac{\mu_0}{4\pi}\ln\!\left[1 + \left(\frac{2h}{d}\right)^2\right]\ell = (0.1\ \mathrm{nH/mm})\ln(101)\times 4\ \mathrm{mm} \approx 1.85\ \mathrm{nH}.$$

**Common mistake.** Ignoring the ground plane and using a free-space formula for two parallel wires. For infinitely long wires in free space $M'$ diverges logarithmically; the image current of the return path is what makes $M'$ finite.

**Common mistake.** Interchanging $h$ and $d$ (giving $M' = 0.1\ln[1 + (2d/h)^2] \approx 0.0148\ \mathrm{nH/mm}$ and $M = M'\ell \approx 0.059\ \mathrm{nH}$) or inverting the ratio $2h/d$ (giving $M' = 0.1\ln[1 + (d/(2h))^2] \approx 0.0010\ \mathrm{nH/mm}$ and $M = M'\ell \approx 0.0040\ \mathrm{nH}$). The logarithm's argument in $M' = [\mu_0/(2\pi)]\ln(r_1'/r_1)$ is the distance to the image ($\sqrt{d^2 + 4h^2}$) over the distance to the other wire ($d$), which is always greater than $1$ and large here.

**Common mistake.** Using a self-inductance formula, or forgetting to multiply the per-unit-length value ($0.4615\ \mathrm{nH/mm}$) by the $4\ \mathrm{mm}$ length.
