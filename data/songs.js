// เพิ่มเพลงใหม่: คัดลอกหนึ่งบรรทัดแล้วแก้ค่า ไม่ต้องแก้ js/game.js
// level 0-3 = Easy..Expert, moves = ท่าเต้น (เฟรม 0-13) ที่เปลี่ยนทุกบีต
// ใช้ไฟล์เพลงของตัวเอง: เพิ่ม file:'assets/music/ชื่อไฟล์.mp3', offset:0 (วินาที) และใส่ bpm ให้ตรงกับเพลง
const SONGS=[
{"en": "Candy Steps", "th": "ก้าวลูกกวาด", "bpm": 84, "turns": 20, "level": 0, "chords": [131, 98, 110, 87], "melody": [4, 5, 6, 5, 8, 6, 5, 4], "wave": "square", "color1": "#ff8fd0", "color2": "#7a6bd8", "icon": "🍭", "moves": [4, 6, 8, 9], "artist": "SWPR Synth"},
{"en": "Sakura Skip", "th": "กระโดดใต้ซากุระ", "bpm": 92, "turns": 22, "level": 0, "chords": [147, 110, 131, 98], "melody": [6, 8, 9, 8, 6, 5, 6, 4], "wave": "triangle", "color1": "#f3b6cd", "color2": "#b8577f", "icon": "🌸", "moves": [10, 7, 12, 13], "artist": "SWPR Synth"},
{"en": "Neon Heartbeat", "th": "หัวใจนีออน", "bpm": 100, "turns": 24, "level": 1, "chords": [110, 87, 131, 98], "melody": [4, 4, 8, 4, 6, 4, 5, 6], "wave": "square", "color1": "#3d0a55", "color2": "#00b8d4", "icon": "💖", "moves": [5, 8, 3, 11], "artist": "SWPR Synth"},
{"en": "Lantern Night", "th": "คืนโคมล้านนา", "bpm": 108, "turns": 26, "level": 1, "chords": [98, 110, 147, 131], "melody": [8, 6, 5, 6, 4, 5, 6, 8], "wave": "triangle", "color1": "#1c0f33", "color2": "#d97a2d", "icon": "🏮", "moves": [9, 12, 6, 10], "artist": "SWPR Synth"},
{"en": "Galaxy Rush", "th": "ซิ่งกาแล็กซี", "bpm": 116, "turns": 28, "level": 2, "chords": [82, 98, 123, 110], "melody": [4, 6, 8, 12, 8, 6, 4, 6], "wave": "sawtooth", "color1": "#050522", "color2": "#7b4dff", "icon": "🪐", "moves": [3, 5, 11, 7], "artist": "SWPR Synth"},
{"en": "Crystal Storm", "th": "พายุคริสตัล", "bpm": 126, "turns": 32, "level": 3, "chords": [123, 82, 98, 92], "melody": [12, 8, 6, 8, 9, 6, 5, 8], "wave": "square", "color1": "#2b4a8f", "color2": "#bfe6ff", "icon": "💎", "moves": [3, 8, 13, 5], "artist": "SWPR Synth"}
];
