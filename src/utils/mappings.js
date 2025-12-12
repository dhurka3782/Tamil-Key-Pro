// Standard mappings and placeholders based on common layouts.

// Tamil 99 Standard Mapping
const engToTam99 = {
    // Vowels (Left Hand)
    "a": "அ", "A": "ஸ", // A -> a=அ, shift+a=ஸ (grantha sa)
    "q": "ஆ", "Q": "ஸ", // Q -> q=ஆ, shift+q=ஸ (alt placement or duplicate) - standardized to image: q=ஆ
    "s": "இ", "S": "ஷ", // S -> s=இ, shift+s=ஷ (grantha sha - verify image) - Image often shows shift+s as Grantha 'sha' or similar.
    "w": "ஈ", "W": "ஷ", // W -> w=ஈ, shift+w=ஷ (grantha sha)
    "d": "உ", "D": "ஜ", // D -> d=உ, shift+d=ஜ (grantha ja)
    "e": "ஊ", "E": "ஜ", // E -> e=ஊ, shift+e=ஜ
    "f": "எ", "F": "ஹ", // F -> f=எ, shift+f=ஹ (grantha ha)
    "r": "ஏ", "R": "ஹ", // R -> r=ஏ, shift+r=ஹ
    "g": "ஐ", "G": "ஸ்ரீ", // G -> g=ஐ, shift+g=ஸ்ரீ
    "t": "ஒ", "T": "க்ஷ", // T -> t=ஒ, shift+t=க்ஷ
    "z": "ஔ", "Z": "ஔ", // Z -> z=ஔ
    "x": "ஓ", "X": "ஓ", // X -> x=ஓ

    // Consonants (Right Hand & Others)
    "h": "க", "H": "க",
    "j": "ப", "J": "ப",
    "k": "ம", "K": "ம",
    "l": "த", "L": "த",
    ";": "ந", ":": "ந",
    "'": "ய", "\"": "ய",

    // Top Row Right
    "y": "ள", "Y": "ஸ்ரீ", // y=ள
    "u": "ற", "U": "ற", // u=ற
    "i": "ன", "I": "ன", // i=ன
    "o": "ட", "O": "[", // o=ட
    "p": "ண", "P": "]", // p=ண
    "[": "ச", "{": "ச",
    "]": "ஞ", "}": "ஞ",

    // Bottom Row
    "c": "வ", "C": "வ",
    "v": "ங", "V": "ங",
    "b": "ல", "B": "ல",
    "n": "ர", "N": "ர",
    "m": "ழ", "M": "ழ", // Common variation: m=ழ (zha)
    ",": "இ", "<": "இ", // Standard often places punctuations or other chars. Leaving logical fallback/standard.

    // Pulli (Virama)
    "&": "்", // Standard shift+7
    ".": "்", ">": "்", // Common shorthand for pulli

    // Special
    "/": "ஃ", "?": "ஃ"
};

// Baamini (Typewriter style)
const engToBaamini = {
    // Vowels (Bottom Row Variants based on image)
    "n": "அ", "N": "ஆ",
    "b": "இ", "B": "ஈ",
    "c": "உ", "C": "ஊ",
    "v": "எ", "V": "ஏ",
    "z": "ஒ", "Z": "ஓ",
    "x": "ஔ", "X": "ஔ",

    // Consonants & Combined (Shift = Consonant + u roughly)
    "q": "ங", "Q": "ஞ்",
    "w": "ந", "W": "நு",
    "e": "ச", "E": "சு",
    "r": "வ", "R": "வு",
    "t": "ல", "T": "லு",
    "y": "ர", "Y": "ரு",
    "u": "ை", "U": "ஜ",
    "i": "ழ", "I": "ழு",
    "o": "ற", "O": "று",
    "p": "ண", "P": "ணு",

    "a": "ய", "A": "யு",
    "s": "ள", "S": "ளு",
    "d": "ன", "D": "னு",
    "f": "க", "F": "கு",
    "g": "ப", "G": "பு",
    "h": "ா", "H": "ஆ", 
    "j": "த", "J": "து",
    "k": "ம", "K": "மு",
    "l": "ட", "L": "டு",

    ";": "ந்", ":": "த்",
    "'": "ட்", "\"": "க்",

    // Special / Brackets
    "[": "ஜ", "{": "ஜு",
    "]": "ஸ", "}": "ஸு",
    "\\": "ஷ", "|": "ஷு",

    // Numbers & Shift Symbols (Top Row Tamil Chars)
    "`": "ஹ", "~": "ஶ",
    "1": "1", "!": "!",
    "2": "2", "@": ":",
    "3": "3", "#": "சூ",
    "4": "4", "$": "கூ",
    "5": "5", "%": "மூ",
    "6": "6", "^": "டூ",
    "7": "7", "&": "ரூ",
    "8": "8", "*": "லூ",
    "9": "9", "(": "(", 
    "0": "0", ")": ")",
    "-": "-", "_": "்",
    "=": "=", "+": "ஸ்ரீ",

    // Others
    "m": "்", "M": "ம்",
    ",": ",", "<": "இ",
    ".": ".", ">": "ஈ",
    "/": "/", "?": "எ"
};

// Reverse map helper
const createReverseMap = (map) => {
    const reversed = {};
    for (const [key, value] of Object.entries(map)) {
        if (!reversed[value]) {
            reversed[value] = key;
        }
    }
    return reversed;
};

export const MAPPINGS = {
    tam99: {
        toTam: engToTam99,
        toEng: createReverseMap(engToTam99)
    },
    baamini: {
        toTam: engToBaamini,
        toEng: createReverseMap(engToBaamini)
    }
};
