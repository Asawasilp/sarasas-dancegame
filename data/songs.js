// เพิ่มเพลงใหม่: คัดลอกหนึ่งบรรทัดแล้วแก้ค่า ไม่ต้องแก้ js/game.js
// level 0-3 = Easy..Expert, moves = ท่าเต้น (เฟรม 0-13) ที่เปลี่ยนทุกบีต
// ใช้ไฟล์เพลงของตัวเอง: เพิ่ม file:'assets/music/ชื่อไฟล์.mp3', offset:0 (ไฟล์ควรเริ่มที่จังหวะแรกของห้องเพลง, offset = วินาทีที่หน่วงก่อนเล่น) และใส่ bpm ให้ตรงกับเพลง
// source = เว็บต้นทาง (แสดงเป็นเครดิต), trackId = เลขท้ายชื่อไฟล์ต้นฉบับ
const SONGS=[
{"en": "Commercial Pop", "th": "Commercial Pop", "artist": "The_Mountain", "bpm": 94, "turns": 34, "level": 0, "color1": "#ff9a3d", "color2": "#d9438f", "icon": "🎤", "moves": [4, 6, 8, 9], "file": "assets/music/commercial-pop.mp3", "offset": 0, "source": "Pixabay", "trackId": 246790},
{"en": "Neon Hearts", "th": "Neon Hearts", "artist": "OpenMindAudio", "bpm": 110, "turns": 40, "level": 0, "color1": "#3d0a55", "color2": "#00b8d4", "icon": "💖", "moves": [5, 8, 3, 11], "file": "assets/music/neon-hearts.mp3", "offset": 0, "source": "Pixabay", "trackId": 503832},
{"en": "Children's Dance", "th": "Children's Dance", "artist": "AlexWriter", "bpm": 134, "turns": 49, "level": 1, "color1": "#ffb020", "color2": "#3fbf7f", "icon": "🎈", "moves": [4, 9, 13, 3], "file": "assets/music/childrens-dance.mp3", "offset": 0, "source": "Pixabay", "trackId": 433473},
{"en": "Echoes of You", "th": "Echoes of You", "artist": "Starlight_Music", "bpm": 136, "turns": 50, "level": 1, "color1": "#1b2a6b", "color2": "#8a5cf0", "icon": "🌟", "moves": [10, 7, 12, 13], "file": "assets/music/echoes-of-you.mp3", "offset": 0, "source": "Pixabay", "trackId": 374876},
{"en": "Prismatic Love", "th": "Prismatic Love", "artist": "Ravewerkz", "bpm": 138, "turns": 50, "level": 2, "color1": "#ff4fa3", "color2": "#23c4e8", "icon": "🌈", "moves": [3, 5, 11, 8], "file": "assets/music/prismatic-love.mp3", "offset": 0, "source": "Pixabay", "trackId": 470195},
{"en": "English EDM", "th": "English EDM", "artist": "SigmaMusicArt", "bpm": 128, "turns": 47, "level": 2, "color1": "#12001f", "color2": "#ff3d81", "icon": "\ud83c\udfa7", "moves": [3, 7, 11, 5], "file": "assets/music/english-edm.mp3", "offset": 0, "source": "Pixabay", "trackId": 296526}
];
