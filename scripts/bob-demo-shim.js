(() => {
  const KEY = "bob-demo:";
  const read = (name, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(KEY + name)) ?? fallback;
    } catch {
      return fallback; // private mode or blocked storage: run on defaults
    }
  };
  const write = (name, value) => localStorage.setItem(KEY + name, JSON.stringify(value));

  // Always demo, even if a visitor types in a token: this page can't reach anyone's Home Assistant
  // Holding the snowman plays Benno's own Last Christmas recording unless the visitor set other music
  const song = new URL("../last-christmas.mp3", location.href).href;
  window.SAVED_SETTINGS = { "WINTER_MUSIC.ID": song, ...read("settings", {}), "DEMO.FORCE": true };
  window.SETTINGS_VERSION = String(read("version", "0"));

  // The alarm as alarm.py keeps it; it rings in this page during its minute (or the snoozed one)
  const hhmm = (date) => date.toTimeString().slice(0, 5);
  function alarmStatus() {
    const alarm = { time: "07:00", on: false, sound: "", stopped: "", snoozed_until: null, ...read("alarm", {}) };
    const now = new Date();
    const due = alarm.snoozed_until ? hhmm(new Date(alarm.snoozed_until)) : alarm.on && alarm.time;
    const ringing = due === hhmm(now) && alarm.stopped !== now.toDateString() + due;
    const sound = alarm.sound || CONFIG.ALARM?.SOUNDS?.[0]?.name;
    return { ...alarm, ringing, ringing_sound: ringing && sound };
  }
  function alarmPost(path, body) {
    const alarm = alarmStatus();
    const now = new Date();
    if (path === "stop") Object.assign(alarm, { stopped: now.toDateString() + hhmm(now), snoozed_until: null });
    else if (path === "snooze")
      Object.assign(alarm, { stopped: now.toDateString() + hhmm(now), snoozed_until: now.getTime() + 9 * 6e4 });
    else Object.assign(alarm, body);
    const { ringing, ringing_sound, ...kept } = alarm;
    write("alarm", kept);
    return alarmStatus();
  }

  const json = (value, status = 200) =>
    new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json" } });
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input, init = {}) => {
    const url = new URL(input.url || input, location.href);
    const match = url.pathname.match(/\/demo\/api\/(.+)$/);
    if (!match) return realFetch(input, init);
    const [route, method] = [match[1], init.method || "GET"];

    if (route === "version") return new Response(String(read("version", "0")));
    if (route === "settings" && method === "GET") return json(read("settings", {}));
    if (route === "settings") {
      try {
        write("settings", JSON.parse(init.body));
        write("version", Date.now());
      } catch {
        return json({ error: "storage full" }, 507); // the panel shows "not saved"
      }
      return json({ version: read("version") });
    }
    if (route === "alarm") return json(method === "GET" ? alarmStatus() : alarmPost("", JSON.parse(init.body || "{}")));
    if (route === "alarm/stop" || route === "alarm/snooze") return json(alarmPost(route.slice(6)));
    // Uploads become data: URLs inside the settings; deleting one is a no-op
    if (route === "backgrounds")
      return json({
        url: await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(init.body);
        }),
      });
    if (route.startsWith("backgrounds/")) return json({});
    return json({ error: "not found" }, 404);
  };
})();
