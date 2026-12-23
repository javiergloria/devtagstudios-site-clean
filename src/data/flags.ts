// Small inline SVG flags (viewBox 0 0 30 20) for the country filter. Add a code here when a new country appears.
const stripesH = (c: string[]) => c.map((f, i) => `<rect y="${(20 / c.length) * i}" width="30" height="${20 / c.length + 0.1}" fill="${f}"/>`).join('');
const stripesV = (c: string[]) => c.map((f, i) => `<rect x="${(30 / c.length) * i}" width="${30 / c.length + 0.1}" height="20" fill="${f}"/>`).join('');
const usStripes = Array.from({ length: 7 }, (_, i) => `<rect y="${(20 / 13) * i * 2}" width="30" height="${20 / 13}" fill="#b22234"/>`).join('');
const hkPetals = [0, 72, 144, 216, 288].map((a) => `<ellipse cx="15" cy="6.6" rx="1.9" ry="3" fill="#fff" transform="rotate(${a} 15 10)"/>`).join('');

export const flags: Record<string, string> = {
	DE: stripesH(['#000', '#dd0000', '#ffce00']),
	FR: stripesV(['#0055a4', '#fff', '#ef4135']),
	EG: stripesH(['#ce1126', '#fff', '#000']) + '<circle cx="15" cy="10" r="2.2" fill="#c09300"/>',
	MX: stripesV(['#006847', '#fff', '#ce1126']) + '<circle cx="15" cy="10" r="2.4" fill="#8c6b3f"/>',
	BR: '<rect width="30" height="20" fill="#009c3b"/><polygon points="15,2 27,10 15,18 3,10" fill="#ffdf00"/><circle cx="15" cy="10" r="4.6" fill="#002776"/>',
	US: '<rect width="30" height="20" fill="#fff"/>' + usStripes + '<rect width="12.5" height="10.8" fill="#3c3b6e"/>',
	JP: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
	KR: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#0047a0"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#cd2e3a"/><g fill="#000"><rect x="3" y="3" width="4" height="1"/><rect x="3" y="5" width="4" height="1"/><rect x="23" y="14" width="4" height="1"/><rect x="23" y="16" width="4" height="1"/></g>',
	HK: '<rect width="30" height="20" fill="#de2910"/>' + hkPetals,
	NL: stripesH(['#ae1c28', '#fff', '#21468b']),
	AT: stripesH(['#c8102e', '#fff', '#c8102e']),
};
