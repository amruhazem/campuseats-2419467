export const MAX_NOTE_LENGTH = 100

// Pure function: trims whitespace and enforces max length on an item's order note.
export function formatOrderNote(rawNote, maxLength = MAX_NOTE_LENGTH) {
    return String(rawNote ?? '').trim().slice(0, maxLength)
}

// Pure function: updates the trimmed note on the matching cart line without mutating input.
export function saveItemNote(cart, itemId, rawNote, maxLength = MAX_NOTE_LENGTH) {
    const cleanNote = formatOrderNote(rawNote, maxLength)
    return cart.map((line) =>
        line.item.id === itemId ? { ...line, note: cleanNote } : line
    )
}