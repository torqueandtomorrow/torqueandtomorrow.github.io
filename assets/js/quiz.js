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
      v: "ZtakEGKcjkY", s: false },
    { q: "In a Swedish test at 110 km/h, how far did the slowest touchscreen car travel while its driver did four simple tasks?",
      o: ["306 m", "750 m", "1,372 m", "3 km"], a: 2,
      why: "1,372 m. A 2005 Volvo with old-school buttons needed just 306 m for the same four tasks.",
      art: "car-buttons-are-back" },
    { q: "Which country makes physical buttons for key car functions mandatory from 1 July 2027?",
      o: ["India", "USA", "China", "Japan"], a: 2,
      why: "China. Euro NCAP also rewards real buttons for indicators, wipers, hazards, horn and the SOS call since 2026.",
      art: "car-buttons-are-back" },
    { q: "In Euro NCAP's December 2026 test of cheap small cars, what did the DR 1.0 EV score for rear-impact protection?",
      o: ["0%", "21%", "55%", "90%"], a: 0,
      why: "0%, and just 21% for side impacts. A low price doesn't guarantee good crash protection.",
      art: "euro-ncap-cheap-cars-crash-test" },
    { q: "Stanford projects a lithium-sulfur cell could store about how much energy per kg? (Today's lithium-ion: about 300 Wh/kg.)",
      o: ["150 Wh/kg", "300 Wh/kg", "500 Wh/kg", "2,000 Wh/kg"], a: 2,
      why: "Around 500 Wh/kg. Each sulfur atom can take two lithium ions, and sulfur is cheap and light. It's still a lab result.",
      art: "sulfur-batteries-cheaper-lighter-evs" },
    { q: "Which hybrid system was dropped from F1 power units for 2026?",
      o: ["MGU-K", "MGU-H", "DRS", "The turbocharger"], a: 1,
      why: "The MGU-H, which recovered energy from the exhaust. It was complex and had little in common with road cars.",
      art: "f1-1000-hp-from-1-6-litres" },
    { q: "Under the 2026 rules, how fast can an F1 turbocharger spin?",
      o: ["15,000 rpm", "50,000 rpm", "150,000 rpm", "1,000,000 rpm"], a: 2,
      why: "Up to 150,000 rpm, ten times faster than the engine itself, which revs to 15,000 rpm.",
      art: "f1-1000-hp-from-1-6-litres" },
    { q: "How far does the top flap of Ferrari's \"Macarena\" rear wing rotate on the straights?",
      o: ["45 degrees", "90 degrees", "180 degrees", "270 degrees"], a: 3,
      why: "A full 270 degrees, flipping upside down to cut drag. From 2027 the switch must take no more than 300 milliseconds.",
      art: "f1-macarena-rear-wing" },
    { q: "The US has proposed delaying mandatory automatic emergency braking for big carmakers to which year?",
      o: ["2027", "2029", "2031", "2035"], a: 2,
      why: "From 1 September 2029 to 1 September 2031. Tests found today's systems struggle at high speed and in low light.",
      art: "us-delays-automatic-emergency-braking" },
    { q: "Under China's draft rule, how long must a crashed EV's battery stay free of fire or explosion?",
      o: ["5 minutes", "10 minutes", "30 minutes", "60 minutes"], a: 3,
      why: "60 minutes, up from 30, giving people more time to get out and rescuers time to arrive.",
      art: "china-ev-battery-60-minute-no-fire-rule" },
    { q: "What happens if you turn the steering wheel of a switched-off Tesla Cybertruck?",
      o: ["It's locked", "The tyres turn", "An alarm sounds", "The wheel turns, but the tyres don't move"], a: 3,
      why: "With steer-by-wire there's no mechanical link: sensors read the wheel and electric motors turn the tyres.",
      art: "steer-by-wire-explained" }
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
  const link = q => q.art ? "articles/" + q.art + ".html" : q.s ? "https://www.youtube.com/shorts/" + q.v : "https://www.youtube.com/watch?v=" + q.v;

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
    w.textContent = q.art ? "Read the article ↗" : q.s ? "Watch the Short ↗" : "Watch the video ↗";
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
