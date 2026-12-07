/* Torque & Tomorrow — Car Tech Quiz. No libraries, no tracking.
   Each question comes from one of our videos; after answering, players can watch it.
   To add a question: copy one block below. "a" = index of the correct option (0-3). */
(() => {
  const Q = [
    { q: "An F1 car's battery at full electric power runs flat in about…",
      o: ["11 seconds", "2 minutes", "One full lap", "10 minutes"], a: 0,
      why: "It can only use 4 MJ per lap. At 350 kW that's gone in about 11 seconds, so the car recharges every lap from braking.",
      v: "uaRMk3Ov0Lc", s: true },
    { q: "At 15,000 rpm, how many combustions per second happen inside a six-cylinder F1 engine?",
      o: ["75", "250", "750", "15,000"], a: 2,
      why: "Up to 750 every second, each one burning in under a thousandth of a second.",
      v: "Vyf4uzmKNTc", s: true },
    { q: "Each cylinder of a 1.6-litre F1 engine is about the size of…",
      o: ["A 330 ml soda can", "A 1-litre bottle", "A car tyre", "A football"], a: 0,
      why: "1.6 litres split across six cylinders is about 267 cc each, smaller than a 330 ml can.",
      v: "GjB8MjvxRvw", s: true },
    { q: "A normal 1.6-litre family car makes about 120 hp. An F1 engine of the same size makes around…",
      o: ["200 hp", "450 hp", "1,000 hp", "5,000 hp"], a: 2,
      why: "Around 1,000 hp, roughly eight times as much, with the hybrid system included.",
      v: "iYGWt6mT5ZQ", s: false },
    { q: "In the 2026 F1 power unit, how much of the power is electric?",
      o: ["None", "About 10%", "Almost half", "All of it"], a: 2,
      why: "Almost half of the roughly 1,000 hp comes from the electric side.",
      v: "iYGWt6mT5ZQ", s: false },
    { q: "Why do most electric cars need only ONE gear?",
      o: ["Gears are too expensive", "The motor gives full torque from zero and spins very fast",
          "EVs are only driven in cities", "The battery can't power a gearbox"], a: 1,
      why: "A petrol engine needs gears to stay in a narrow power band. An electric motor has strong torque from 0 rpm and a huge rev range, so one gear covers everything.",
      v: "UsyZuFkiyIg", s: true },
    { q: "Safety group Euro NCAP now rewards cars that keep…",
      o: ["Bigger touchscreens", "Real buttons for key controls", "Manual gearboxes", "Paper owner's manuals"], a: 1,
      why: "Physical buttons for indicators, wipers, hazard lights, horn and emergency call, because you can use them without looking.",
      v: "LiogLbYlIco", s: true },
    { q: "New digital car keys on your phone use which radio to measure exactly how far away you are?",
      o: ["FM radio", "Ultra-wideband (UWB)", "Infrared", "4G"], a: 1,
      why: "Ultra-wideband measures distance precisely, which makes relay theft much harder.",
      v: "6iYxHQz4POo", s: true },
    { q: "In a steer-by-wire car, what actually turns the front wheels?",
      o: ["A steel steering column", "Electric motors at the front axle", "Hydraulic pipes", "The driver's feet"], a: 1,
      why: "The steering wheel is just a sensor. Two control units read it and electric motors do the steering. If one unit fails, the other takes over.",
      v: "DUHeR7o1dR4", s: true },
    { q: "How much body weight can an F1 driver lose in a single hot race?",
      o: ["Up to 100 g", "Up to 500 g", "Up to 4 kg", "Up to 15 kg"], a: 2,
      why: "Mostly sweat. Cockpits get extremely hot and drivers work hard against huge g-forces.",
      v: "YP2wD27BHas", s: true },
    { q: "Which of these is #1 on our list of car tech that could disappear by 2035?",
      o: ["The seat belt", "The manual gearbox", "The headlight", "The brake pedal"], a: 1,
      why: "The manual gearbox. The spare wheel, side mirror, car key and steering column also made the list.",
      v: "ZtakEGKcjkY", s: false }
  ];
  const ROUND = 10;
  const RANKS = [
    [10, "Pit Wall Genius", "Perfect score. The engineers want your number."],
    [8, "Race Engineer", "Brilliant. You really know how cars work."],
    [6, "Racing Driver", "Strong lap. A few more Shorts and you'll be perfect."],
    [4, "Track Day Rookie", "Good start. Watch the Shorts and try again."],
    [0, "Learner Driver", "Everyone starts somewhere. Watch a few Shorts and beat this!"]
  ];

  const box = document.getElementById("quiz");
  if (!box) return;
  const $ = s => box.querySelector(s);
  const store = {
    get() { try { return +localStorage.getItem("tt-quiz-best") || 0; } catch { return 0; } },
    set(n) { try { localStorage.setItem("tt-quiz-best", n); } catch {} }
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const link = q => q.s ? "https://www.youtube.com/shorts/" + q.v : "https://www.youtube.com/watch?v=" + q.v;

  let round = [], i = 0, score = 0;

  function show(id) {
    for (const s of box.querySelectorAll(".qz-screen")) s.hidden = s.id !== id;
    const h = box.querySelector("#" + id + " h2");
    if (h) h.focus();
  }

  function start() {
    round = shuffle(Q).slice(0, ROUND).map(q => {
      const order = shuffle([0, 1, 2, 3]);
      return { ...q, o: order.map(k => q.o[k]), a: order.indexOf(q.a) };
    });
    i = 0; score = 0;
    ask();
  }

  function ask() {
    const q = round[i];
    $("#qz-num").textContent = "Question " + (i + 1) + " of " + round.length;
    $("#qz-score").textContent = "Score " + score;
    $("#qz-bar").style.width = (i / round.length * 100) + "%";
    $("#qz-q").textContent = q.q;
    const opts = $("#qz-opts");
    opts.replaceChildren();
    q.o.forEach((t, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "qz-opt";
      b.innerHTML = '<span class="qz-key">' + "ABCD"[k] + "</span><span></span>";
      b.lastChild.textContent = t;
      b.onclick = () => answer(k);
      opts.append(b);
    });
    $("#qz-feedback").hidden = true;
    show("qz-play");
  }

  function answer(k) {
    const q = round[i];
    const btns = [...box.querySelectorAll(".qz-opt")];
    btns.forEach((b, n) => {
      b.disabled = true;
      if (n === q.a) b.classList.add("right");
      else if (n === k) b.classList.add("wrong");
    });
    const ok = k === q.a;
    if (ok) score++;
    $("#qz-score").textContent = "Score " + score;
    $("#qz-verdict").textContent = ok ? "Correct!" : "Not quite.";
    $("#qz-verdict").className = ok ? "ok" : "no";
    $("#qz-why").textContent = q.why;
    const w = $("#qz-watch");
    w.href = link(q);
    w.textContent = q.s ? "Watch the Short ↗" : "Watch the video ↗";
    $("#qz-next").textContent = i + 1 < round.length ? "Next question" : "See my result";
    $("#qz-feedback").hidden = false;
    $("#qz-next").focus();
  }

  function finish() {
    const best = Math.max(store.get(), score);
    store.set(best);
    const [, title, msg] = RANKS.find(r => score >= r[0]);
    $("#qz-bar").style.width = "100%";
    $("#qz-final").textContent = score + "/" + round.length;
    $("#qz-rank").textContent = title;
    $("#qz-msg").textContent = msg;
    $("#qz-best").textContent = "Your best: " + best + "/" + round.length;
    const text = "I scored " + score + "/" + round.length + " on the Torque & Tomorrow Car Tech Quiz and I'm a \"" + title + "\" 🏁 Can you beat me?";
    const url = "https://torqueandtomorrow.github.io/games.html";
    $("#qz-wa").href = "https://wa.me/?text=" + encodeURIComponent(text + " " + url);
    $("#qz-fb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
    const share = $("#qz-share");
    share.hidden = !navigator.share;
    share.onclick = () => navigator.share({ title: "Car Tech Quiz", text, url }).catch(() => {});
    show("qz-end");
  }

  $("#qz-start").onclick = start;
  $("#qz-again").onclick = start;
  $("#qz-next").onclick = () => { i++; i < round.length ? ask() : finish(); };
  const best = store.get();
  if (best) $("#qz-start-best").textContent = "Your best so far: " + best + "/" + ROUND;
})();
