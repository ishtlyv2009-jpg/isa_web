// The same academic reports and media are rendered inline in both modes.
const reports = [
  `<div class="intro">
        <p class="eyebrow"><span class="led" aria-hidden="true"></span> project_1 / logic</p>
        <h2>Building Logic Gates</h2>
        <p class="lede">Our SITE 1101 team built NOT, AND, and OR gates with transistors, buttons, resistors, and LEDs. We also worked with another team to build a bonus XOR gate.</p>
      </div>
      <div class="experiment" id="logic-lab"></div>
<div class="explanation">
        <article class="notes">
          <h3>How the circuits work</h3>
          <p>Each button supplies a binary input, and the LED shows the output. A pressed button represents 1. A lit LED represents 1.</p>
          <p><strong>NOT.</strong> With the button released, the transistor is off and current flows through the LED. Pressing the button switches the transistor on and creates a path to ground that bypasses the LED, turning it off.</p>
          <p><strong>AND.</strong> Two input transistors sit in series. Both buttons must be pressed to complete the path and switch the driver so the LED lights up.</p>
          <p><strong>OR.</strong> Two input transistors sit in parallel. Either button can complete a path, so the LED lights when one or both buttons are pressed.</p>
          <p><strong>Bonus XOR.</strong> We added a circuit to the OR logic that turns the LED off when both buttons are pressed. The LED lights only when exactly one button is pressed.</p>
        </article>
        <article class="notes">
          <h3>Gate truth table</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>A</th><th>B</th><th>NOT A</th><th>AND</th><th>OR</th><th>XOR</th></tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted">Toggle A and B in the lab above to try each row. A bright output represents a lit LED.</p>
        </article>
      </div>
      <section class="project-media" aria-labelledby="logic-media">
        <h3 id="logic-media">Photos and videos</h3>
        <div class="media-grid">
          <figure>
            <img src="images/logic.png" alt="Hardware logic gates project" width="1280" height="734" loading="lazy">
          </figure>
          <iframe class="media-player" src="https://www.youtube-nocookie.com/embed/HLQOGgnntX4"
            title="SITE 1101 hardware logic gates demonstration" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        </div>
      </section>`,
  `<div class="intro">
        <p class="eyebrow"><span class="led" aria-hidden="true"></span> project_2 / hour of ai</p>
        <h2>Hour of AI</h2>
        <p class="lede">We took our Hour of AI session to Ramani, where we introduced pupils to ADA University and walked them through coding step by step.</p>
      </div>
      <div class="experiment" id="ai-lab"></div>
<div class="explanation">
        <article class="notes">
          <h3>Our visit to Ramani</h3>
          <p>After classes, we met at ADA University and drove to the F.I. Mehdiyev Garalar Village Secondary School of Qubadli district in Ramani. The school serves displaced families from Qubadli. The staff welcomed us in the schoolyard before we met the pupils in their classroom.</p>
        </article>
        <article class="notes">
          <h3>Four laptops, four groups</h3>
          <p>When we couldn’t connect our laptops to either of the school’s projectors, we split the class into four groups and gave each group a laptop to follow along. We shared the ADA University presentation we had prepared, then wrote code and explained each step. The pupils asked thoughtful questions about both coding and university life.</p>
          <p>We closed the session by handing out certificates, sweets, and stickers. We left hoping the pupils would keep exploring coding and technology.</p>
        </article>
      </div>
      <section class="project-media" aria-labelledby="ai-media">
        <h3 id="ai-media">Photos and videos</h3>
        <div class="media-grid">
          <figure>
            <img src="images/school.png" alt="The school in Ramani visited during Hour of AI" width="960" height="1280" loading="lazy">
            <figcaption>The school in Ramani</figcaption>
          </figure>
          <figure>
            <img src="images/class.png" alt="Classroom during the Hour of AI visit" width="1280" height="960" loading="lazy">
            <figcaption>The Hour of AI classroom session</figcaption>
          </figure>
          <iframe class="media-player" src="https://www.youtube-nocookie.com/embed/dyf0DmMjFEs"
            title="Hour of AI school visit in Ramani" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        </div>
      </section>`,
  `<div class="intro">
        <p class="eyebrow"><span class="led" aria-hidden="true"></span> project_3 / robotics</p>
        <h2>Robotics</h2>
        <p class="lede">Our LEGO robot followed two different routes using the same code. A color sensor measured reflected light, and a proportional controller adjusted the speeds of two motors to steer.</p>
      </div>
      <div class="experiment" id="robotics-lab"></div>
<div class="explanation">
        <article class="notes">
          <h3>How the robot follows the line</h3>
          <p>The color sensor on port 3 measures reflected light. Dark surfaces reflect less light than lighter ones. The program stores the reading in <code>light</code> and calculates a steering correction with <code>turn = (35 − light) × 0.9</code>.</p>
          <p>The motors on ports B and C start from a base speed of 10. The program sends <code>10 − turn</code> to motor B and <code>10 + turn</code> to motor C. At a reading of 25, the correction is 9, so the motors receive speeds of 1 and 19. At the target reading of 35, both motors run at 10 and the robot goes straight. The loop pauses for 10 milliseconds before taking the next reading.</p>
        </article>
        <article class="notes">
          <h3>One controller, two routes</h3>
          <p>The first route was rectangular and the second had a more complicated shape. The same program handled both by reading the surface and correcting its direction at each step. At corners the robot kept adjusting until it found the line again. Small side-to-side movements showed those corrections in action.</p>
          <p>We tuned the base speed, target reading, and proportional gain together. Excess speed leaves less time to correct. A high gain can cause abrupt turns, while a low gain can make the robot react too slowly.</p>
        </article>
      </div>
      <section class="project-media" aria-labelledby="robotics-media">
        <h3 id="robotics-media">Photos and videos</h3>
        <div class="media-grid">
          <video class="media-player project-video" controls playsinline preload="none" aria-label="LEGO robot project clip">
            <source src="images/robot.mp4" type="video/mp4">
            <a href="images/robot.mp4">Download the LEGO robot project clip</a>
          </video>
          <iframe class="media-player" src="https://www.youtube-nocookie.com/embed/zsH9vHrXcCs"
            title="LEGO robot line-following demonstration" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        </div>
      </section>`,
];
