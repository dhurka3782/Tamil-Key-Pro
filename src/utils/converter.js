import { MAPPINGS } from './mappings';

export const convertText = (text, mode) => {
    if (!text) return "";

    let map;
    switch (mode) {
        case 'engToTam99':
            map = MAPPINGS.tam99.toTam;
            break;
        case 'tam99ToEng':
            map = MAPPINGS.tam99.toEng;
            break;
        case 'engToBaamini':
            map = MAPPINGS.baamini.toTam;
            break;
        case 'baaminiToEng':
            map = MAPPINGS.baamini.toEng;
            break;
        default:
            return text;
    }

    // Simple character replacement for now.
    // For more complex scripts (like Baamini which has pre/post modifiers), 
    // we might need more complex logic.
    // Given "import" -> "னரண்டைஏ", we might need word lookups or sequence lookups.

    // Greedy approach: Check for longer sequences first if map has them?
    // Our current map structure is mostly chars.

    // Let's handle string replacement character by character for now,
    // but if we support words, we might need to look ahead.

    // Naive char-by-char:
    return text.split('').map(char => map[char] || char).join('');
};
