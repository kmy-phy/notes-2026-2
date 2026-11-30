---
title: "Part 2 — Circuits, Beams, Light and the Hall Effect (Experiments 7–11)"
---

<div class="lang-switch"><a class="on">English</a><a href="../part2-ko/">한국어</a></div>

<div class="running-head"><span>General Physics Lab II</span><span>Part 2 · Experiments 7–11</span></div>

# Part 2 — Circuits, Beams, Light and the Hall Effect { .part-title }

<p class="source-note">Lab manuals and the review session of 30 November 2026 · <a class="pdf-link" href="notes.pdf" download="Physics-Lab-II-Part-2.pdf">This part as PDF</a></p>

**In this part.** The five experiments of the second rotation, numbered 1–5 in the Part 2 manuals and §7–11 here: RC circuits, the charge-to-mass ratio of the electron, interference and diffraction of light, the focal length of lenses, and the Hall effect. Each is summarised under purpose, theory, apparatus and procedure, analysis, and cautions. The Hall effect was discussed in the review session in detail (§11.6).

!!! quote "Conventions used in this part."
    - SI units throughout; the same Capstone vocabulary as in Part 1.
    - Distances along the optics track are read from its scale or with a metre stick.

---

## 7 RC Circuits

<p class="lecture-tag">Part 2 manual, experiment 1</p>

### 7.1 Purpose

Measure directly how the voltages across, and the currents through, the resistors and the capacitor of a simple RC circuit change while the capacitor charges, while it is charged (steady state), and while it discharges, and compare with theory.

### 7.2 Theory

<figure markdown>
  ![RC circuit](images/lab-rc.svg){ .tex-fig width="380" }
  <figcaption markdown="span">Figure 7.1. The circuit: a $33\ \Omega$ resistor in series with a $100\ \Omega$ resistor that is in parallel with a $470\ \mu\mathrm F$ capacitor. The voltage sensor is across the capacitor and the current sensor is in the capacitor branch.</figcaption>
</figure>

A capacitor's voltage cannot jump, since $V_C = Q/C$ and the charge changes only through a finite current. An uncharged capacitor therefore behaves at first like a wire, and a fully charged one like a break in the circuit.

!!! abstract "Key formula 7.1 (Charging and discharging)"
    A capacitor charging through resistance $R$ towards voltage $V_0$, and discharging through $R$ from $V_0$, follows

    $$
    V_C(t) = V_0\left(1 - e^{-t/\tau}\right), \qquad V_C(t) = V_0\, e^{-t/\tau}, \qquad \tau = RC,
    $$

    and the capacitor current decays as $e^{-t/\tau}$ in both cases, with opposite signs.

For the circuit of Figure 7.1 with source $V_0 = 3\ \mathrm V$:

- **Switch closed, just after.** The capacitor acts as a wire and shorts the $100\ \Omega$ resistor, so the whole source voltage is across $33\ \Omega$: $I_{33} = 3/33 \approx 91\ \mathrm{mA}$. This is why the initial current through the series resistor is higher than its steady value.
- **Charging.** Seen from the capacitor, the rest of the circuit is a source of $3 \times \frac{100}{133} = 2.26\ \mathrm V$ behind $33\,\|\,100 = 24.8\ \Omega$, so $\tau = 24.8\ \Omega \times 470\ \mu\mathrm F \approx 12\ \mathrm{ms}$. $V_C$ rises from 0 to 2.26 V while the capacitor current falls to zero.
- **Steady state.** No current flows in the capacitor branch. The current $3/133 = 22.6\ \mathrm{mA}$ flows through $33\ \Omega$ and $100\ \Omega$, $V_C = V_{100} = 2.26\ \mathrm V$, $V_{33} = 0.74\ \mathrm V$, and $V_C + V_{33} = 3\ \mathrm V$, the source voltage.
- **Switch opened.** The $33\ \Omega$ branch is cut off, so its voltage and current are zero. The capacitor discharges through $100\ \Omega$ with $\tau = 47\ \mathrm{ms}$; its current now flows the other way, so the capacitor-branch current is negative.

If instead a single resistor $R$ is in series with the capacitor (procedure step 9), the time constant is simply $RC$.

### 7.3 Apparatus and procedure

AC/DC Electronics Laboratory board, $33\ \Omega$ and $100\ \Omega$ resistors, a $470\ \mu\mathrm F$ capacitor, a push-button switch, and the **Voltage Sensor** and **Current Sensor**. In our class the circuit was powered from the PASCO interface (Signal Generator set to DC) instead of D-cells.

1. Build the circuit; put the voltage sensor across the capacitor and the current sensor in series with it. Set the sample rate to 1000 Hz and display $V$–$t$ and $I$–$t$.
2. Start recording, hold the switch closed until $V$ and $I$ stop changing, then release it and wait until they settle again.
3. Record the steady-state voltage and current of the capacitor branch, then repeat with the sensors on the $33\ \Omega$ resistor.
4. Repeat with a resistor in series with the capacitor alone.

### 7.4 Analysis

Mark on each graph the charging, steady-state and discharging regions; fill in the steady-state table; check that the two voltages in the steady state add up to the source voltage; and answer why the series-resistor voltage and current are zero while the capacitor discharges, and why the capacitor-branch current is negative then.

### 7.5 Cautions

- Never connect the source terminals without a load.
- An electrolytic capacitor is polarised: its marked negative lead must go to the negative side.
- The time constants are only tens of milliseconds, so the sample rate must be high (1000 Hz).

!!! info "Remark — From the review"
    The full experiment also studies the charging and discharging transients, but in Part 2 the class did not go that far and worked mainly with the steady state. Several students nevertheless analysed the charging and discharging data in their reports; the instructor remarked that the AI-assisted manual may have prompted this.

---

## 8 Charge-to-Mass Ratio of the Electron

<p class="lecture-tag">Part 2 manual, experiment 2</p>

### 8.1 Purpose

Follow the circular path of an electron beam from an electron gun in a uniform magnetic field, and from it determine the specific charge $e/m$, as J. J. Thomson did in 1897; compare with the theoretical value.

### 8.2 Theory

The tube is filled with helium at low pressure. Electrons ionise and excite the gas, which glows and makes the path visible. An electron moving at speed $v$ perpendicular to a uniform field $B$ feels the Lorentz force $evB$, which is always perpendicular to the velocity: the speed stays constant and the electron moves on a circle of radius $r$, the magnetic force supplying the centripetal force:

$$
evB = \frac{mv^2}{r}.
$$

The speed comes from the accelerating voltage $V$ of the gun:

$$
eV = \tfrac12 mv^2.
$$

Eliminating $v$ gives $e/m = 2V/(B^2r^2)$. The field is produced by Helmholtz coils of radius $R$ and $N$ turns each, carrying current $I_H$:

$$
B = \left(\frac45\right)^{3/2}\frac{\mu_0 N I_H}{R}.
$$

!!! abstract "Key formula 8.1 (Specific charge)"

    $$
    \frac em = \frac{2V}{B^2 r^2} = 2V\,\frac{\left(\frac54\right)^3 R^2}{\left(\mu_0 N I_H r\right)^2},
    $$

    with $R = 158\ \mathrm{mm}$ and $N = 130$ turns per coil. The accepted value is $e/m = 1.76\times10^{11}\ \mathrm{C/kg}$.

### 8.3 Apparatus and procedure

The $e/m$ tube on a Helmholtz-coil base, a **mirrored scale** fixed to one coil, a constant-voltage supply for the accelerating voltage (up to 250 V) and a constant-current supply for the coils and the 6.3 V filament. The apparatus was set up in advance and the measurement was done together with the teacher.

1. In a darkened room, set the accelerating voltage to about 120 V and wait a few minutes for the filament to warm up until the beam appears.
2. Increase the coil current until the beam bends upward into a complete circle. If it does not bend at all, the two coils' currents oppose each other: reverse one coil. If it bends down, swap the leads at the supply.
3. Read $I_H$ and $V$, and measure the radius $r$ on the mirrored scale (see below), reading both sides and averaging.
4. Change $V$ and $I_H$ and repeat about five times.

### 8.4 Analysis

Compute $e/m$ for each trial with Key formula 8.1 and its percentage error from $1.76\times10^{11}\ \mathrm{C/kg}$.

### 8.5 Cautions

- **The mirrored scale is the key to this measurement.** When we measure something with an ordinary ruler we do not worry about the line of sight, because the ruler touches the object and it makes little difference whether we look from the front or from the side. Here the beam is inside the glass tube, some distance from the scale, so the line of sight matters a great deal (parallax). Move your head until the beam you see and its image in the mirrored scale coincide; read the scale at that moment.
- The tube is a thin-walled evacuated glass bulb: never knock or press it.
- Before switching on, turn all voltage and current dials fully counter-clockwise.

---

## 9 Interference and Diffraction of Light

<p class="lecture-tag">Part 2 manual, experiment 3</p>

### 9.1 Purpose

Observe single-slit diffraction and double-slit interference with a laser, measure the intensity pattern, and compare the positions of the minima and maxima with theory; then see how the pattern changes with the wavelength (red and green lasers).

### 9.2 Theory

!!! abstract "Key formula 9.1 (Single and double slits)"
    For a single slit of width $a$, the dark fringes (minima) are at

    $$
    a\sin\theta = m\lambda, \qquad m = 1, 2, 3, \dots
    $$

    For two slits with separation $d$, the bright fringes (maxima) are at

    $$
    d\sin\theta = n\lambda, \qquad n = 0, 1, 2, \dots
    $$

    For small angles, with $L$ the slit-to-sensor distance and $\Delta x = 2x$ the distance between the $m$-th (or $n$-th) fringes on the two sides of the centre,

    $$
    \sin\theta \approx \tan\theta = \frac{\Delta x}{2L}.
    $$

Measuring from the fringe on one side to the same fringe on the other side is more accurate than judging where the centre is. The central maximum of the single slit is twice as wide as the others, since $m = 0$ is not a minimum. The single-slit pattern is also present in the double-slit pattern as its envelope: where a single-slit minimum falls on a double-slit maximum, that maximum is missing, so care is needed when counting $n$.

The slit widths are known only to $\pm 0.005\ \mathrm{mm}$, which is 25 % for the 0.02 mm slit. So the single-slit data are used the other way round: the known laser wavelength is used to compute the slit width.

### 9.3 Apparatus and procedure

Optics track, red diode laser (650 nm) and green diode laser, single- and double-slit disks, a **Light Sensor** behind an aperture bracket, and a **Rotary Motion Sensor** on a linear translator (rack and pinion), which measures the **position of the light sensor** as it scans across the pattern.

1. Measure the slit-to-sensor distance $L$ (about 0.95 m) and enter it and the laser wavelength in the Calculator.
2. Look at the patterns of the four single slits (0.16, 0.08, 0.04, 0.02 mm) by eye, then scan the 0.02 mm and 0.04 mm slits with the sensor in a dark room.
3. Replace the disk by the double slits at the same position and scan $a = 0.04\ \mathrm{mm}$ with $d = 0.25\ \mathrm{mm}$ and with $d = 0.50\ \mathrm{mm}$.
4. Replace the red laser by the green one at the same position and scan $a = 0.04$, $d = 0.25\ \mathrm{mm}$ again.

### 9.4 Analysis

- Single slit: with the coordinate tool measure $\Delta x$ between the $m$-th minima on the two sides and compute $a = 2Lm\lambda/\Delta x$. Using a higher-order minimum improves the accuracy.
- Double slit: measure $\Delta x$ between the $n$-th maxima as far out as can be counted, and compute $\lambda = d\,\Delta x/(2Ln)$.
- Compare: a single slit and a double slit with the same $a$ share the same envelope; doubling $d$ halves the fringe spacing; the green pattern, with its shorter wavelength, is narrower than the red one.

### 9.5 Cautions

- Never shine the laser into anyone's eye.
- Hold the back of the rotary motion sensor down while turning the pulley so that it does not wobble.
- If the intensity saturates at 100 %, lower the light-sensor gain and repeat the scan.
- The noise on the central maximum comes from the poorly collimated beam of the diode laser; it does not shift the minima.

!!! info "Remark — From the review"
    The data come out beautifully in this experiment, which the instructor found striking. With the green laser the class also looked at how the single-slit pattern changes; teams that did the experiment fully will have done this too.

---

## 10 Focal Length of a Converging and a Diverging Lens

<p class="lecture-tag">Part 2 manual, experiment 4</p>

### 10.1 Purpose

Verify the thin-lens equation with a converging lens, and determine the focal length of a diverging lens whose focal length is not given, arguing from experimental results.

### 10.2 Theory

!!! abstract "Key formula 10.1 (Thin-lens equation)"
    With object distance $s_o$, image distance $s_i$ and focal length $f$,

    $$
    \frac1f = \frac1{s_o} + \frac1{s_i}.
    $$

    Real images on the far side of the lens have $s_i > 0$; virtual images have $s_i < 0$; a diverging lens has $f < 0$.

So a graph of $1/s_i$ against $1/s_o$ is a straight line of slope $-1$, and both of its intercepts equal $1/f$.

A diverging lens alone forms only virtual images, which cannot be caught on a screen, so its focal length has to be found indirectly. For two thin lenses in contact the powers add,

$$
\frac1{f_{\text{comb}}} = \frac1{f_1} + \frac1{f_2},
$$

which follows from applying the thin-lens equation twice, with the image of the first lens as the object of the second. If the combination of the diverging lens with the converging lens is still converging, its focal length can be measured on the screen and $f_2$ solved for. Alternatively, the real image formed by the converging lens can be used as a virtual object for the diverging lens placed in front of it.

### 10.3 Apparatus and procedure

Optics track, light source with a crossed-arrow target, the basic lens holder, viewing screen, converging lens A and diverging lens B.

1. With the light source at the 6 cm mark of the track and the lens at the 30 cm mark, slide the screen until the image of the target is sharpest. Record $s_o$ (lens to light source) and $s_i$ (lens to screen).
2. Move the lens 10 cm farther and repeat, for five or more object distances.
3. Plot $1/s_o$ against $1/s_i$ and find $f_A$.
4. Design and carry out an experiment to find $f_B$ and present the result.

### 10.4 Analysis

Read $1/f_A$ from the intercepts of the line (or average $f$ over the trials). For lens B, use the combination formula with the measured $f_{\text{comb}}$ and $f_A$. The answer to a question in the review: **the focal length of the diverging lens is $-15\ \mathrm{cm}$.**

### 10.5 Cautions

- The image is never perfectly sharp; move the screen back and forth through the best position and take the middle.
- Distances are measured from the lens to the front of the light source and from the lens to the front of the screen.
- Keep track of signs: a diverging lens has negative $f$.

!!! info "Remark — From the review"
    Some teams had prepared an Excel sheet in advance with the help of AI and simply fed their data into it. In one team a member then did the calculation by hand and got a different answer, and the team spent a long time comparing the two to find which was right. Always do the calculation yourself.

---

## 11 The Hall Effect

<p class="lecture-tag">Part 2 manual, experiment 5 · discussed in detail in the review</p>

### 11.1 Purpose

Measure the Hall voltage across a semiconductor sample as a function of the sample current (at constant magnetic field) and of the magnetic field (at constant current), compare with theory, find the sign of the charge carriers, and compare the carrier densities obtained from the two experiments.

### 11.2 Theory

<figure markdown>
  ![Hall effect in a slab](images/lab-hall.svg){ .tex-fig width="380" }
  <figcaption markdown="span">Figure 11.1. Hall geometry. The current $i$ flows along the length $w$; the field $B$ is along the thickness $d$; the Hall voltage $U_H$ appears across the width $b$.</figcaption>
</figure>

Charges drifting with speed $v$ in the field $B$ feel the force $q\vec v\times\vec B$, which pushes them to one side of the sample. The charge that builds up there creates a transverse electric field $E$, and the charges stop being deflected when the electric force balances the magnetic one:

$$
qE = qvB.
$$

If the Hall voltage $U_H$ is measured across the width $b$, then $E = U_H/b$. The current is carried by $n$ carriers per unit volume through the cross-section $b\times d$: $i = n e v\,(bd)$, so $v = i/(nebd)$. Substituting,

$$
\frac{U_H}{b} = \frac{i}{nebd}\,B \quad\Longrightarrow\quad U_H = \frac{iB}{ned}.
$$

The width $b$ cancels. What is left is $d$, the thickness of the sample **along the magnetic field**.

!!! abstract "Key formula 11.1 (Hall voltage)"

    $$
    U_H = \frac{iB}{ned}
    $$

    - At constant $B$, varying $i$: $U_H = \left(\dfrac{B}{ned}\right) i$, slope $B/(ned)$.
    - At constant $i$, varying $B$: $U_H = \left(\dfrac{i}{ned}\right) B$, slope $i/(ned)$.

    For our n-type germanium sample $w = 3.9\ \mathrm{mm}$, $b = 2.3\ \mathrm{mm}$, $d = 1.2\ \mathrm{mm}$.

The sign of $U_H$ shows the sign of the carriers: for the same current direction, negative carriers drifting one way and positive carriers drifting the other way are pushed to the **same** side, so they charge that side oppositely.

### 11.3 Apparatus and procedure

Hall effect apparatus with an electromagnet, the Hall probe holding the n-type germanium sample, and the **Magnetic Field Sensor**. The **Hall voltage sensor** and the **Hall current sensor** are built into the apparatus (the green unit behind the probe) and were wired to the interface in advance by the teacher.

*Experiment A: vary the current.* Put the probe at the centre of the magnet and set the magnet (excitation) current $I_M$, e.g. 500 mA, so that $B$ is constant. Increase the Hall current $i$ in steps of 0.5 mA up to 5.5 mA, recording $U_H$ each time. Then replace the probe by the field sensor to measure $B$. Repeat at another $I_M$, e.g. 800 mA.

*Experiment B: vary the field.* The field cannot be set directly; it is controlled through the magnet current $I_M$. First calibrate $B$ against $I_M$ with the field sensor from 50 mA to 900 mA in 50 mA steps, and fit a **cubic** $B = a + bI_M + cI_M^2 + dI_M^3$ (fit coefficients, not the sample dimensions). Enter this in the Calculator, so that $B$ is computed automatically. Then put the Hall probe back, fix $i$ (e.g. 5 mA), step $I_M$ from 50 to 900 mA recording $U_H$, and repeat at another $i$ (e.g. 8 mA).

### 11.4 Analysis

1. Experiment A: fit a line to $U_H$ against $i$ and obtain $n$ from the slope $B/(ned)$.
2. Experiment B: fit a line to $U_H$ against $B$ and obtain $n$ from the slope $i/(ned)$.
3. From the sign of $U_H$, with a diagram of $\vec B$, the drift velocity and the Lorentz force, determine the sign of the carriers.
4. Optionally, the drift speed is $v = U_H/(bB)$.

### 11.5 Cautions

- Return the magnet current to zero after each series so the magnet does not overheat.
- Tare the field sensor with the magnet current off, and measure the field at the same place as the sample.
- Use the thickness $d = 1.2\ \mathrm{mm}$ in $U_H = iB/(ned)$ (see §11.6).

### 11.6 Discussion in the review

**The sign of the carriers.** In the probe diagram the Hall current $I_s$ flows from top to bottom through the sample, and the voltage leads are connected so that a positive reading means the **left side is at the higher potential**. The teacher wired the apparatus to match. As the Hall current was increased at constant field, the Hall voltage grew more and more **negative**. The majority carriers of an n-type semiconductor are electrons, and electrons produce the potential difference in the opposite direction; so the negative reading tells us that the sample is n-type, not p-type. In experiment B the Hall voltage is again negative, for the same reason.

**Why a cubic fit for the field.** We would like $B$ to be proportional to the magnet current, and at first it nearly is: within the scatter of our data a straight line would not be far off. But not exactly. The magnet has an iron core; a ferromagnet lines up its atomic magnetic moments with the applied field, in proportion to it while the field is weak. As the field keeps growing the alignment can no longer keep up, because once most of the moments are already aligned there are few left to align. This is **magnetic saturation** of the iron core, and it is why the manual fits a cubic rather than a line. How much the choice of fit changes the result was not examined.

**Which dimension is $d$?** Teams divided by different numbers: some by 2.3 mm, some by 1.2 mm (and 3.9 mm was also a candidate). The analysis page gives $d = 1.2\ \mathrm{mm}$, the thickness, and that is correct. Deriving the formula yourself, as in §11.2, shows why: the width $b$ across which $U_H$ is measured cancels, and only the thickness along $B$ survives.

**Two values of $n$.** In theory the carrier densities from experiments A and B must be equal, since the same sample was used. In practice they differ (the teacher's own measurement did too), although with careful work the difference should be small. The teams' values showed no consistent pattern: in one team the value from B was larger, in others it was smaller. There was no time to discuss the cause in class; it was left as homework to think about the most likely cause from the theory, the apparatus and the data, to be shared at the next session.
