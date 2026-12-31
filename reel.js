// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'Everything I typed\nand never sent you', hookTop: 14, bg: '#1b2036', split: .66, ready: w => !!w.site,
  music: { root: 57, scale: 'minor', chords: [0, 5, 3, 4], bpm: 70, lead: 'piano', seed: 17, pad: .7 }, siteSound: .55,
  async play(r) {
    const s = r.win.site, d = ['I miss you', 'are you eating well?', 'I still have your jacket', 'are you awake?', 'I was wrong. I am sorry']; s.again(); s.draft(d[0], 1.4, .7, .7);
    r.code('chat.js', `// nothing I delete is really gone\ninput.onDelete = letter => {\n  letter.fall();\n  floor.keep(letter);\n};`, 3.6); await r.wait(3); r.hideHook();
    for (const t of d.slice(1, r.short ? 3 : 5)) { s.draft(t, 1.3, .6, .7); await r.wait(2.8); }
    r.code('rise.js', `// one night they all came back up\nfor (const letter of floor)\n  letter.goTo("I miss you");`, 1.7); await r.wait(1.5);
    r.mark('finale'); s.up(); r.full(1.4); await r.wait(4.6); s.send('hey'); await r.wait(2.9); s.answer(); await r.wait(r.short ? 2.6 : 4);
    await r.note('Noor,', 'Next time<br>I will just press send.', 'Yours, Sam', r.short ? 2.8 : 3.8, 78); await r.fade(.5);
  }
};
