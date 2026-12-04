import { describe, it, expect } from 'vitest'
import { saveItemNote, MAX_NOTE_LENGTH } from '../features.js'

const sampleCart = [
    { item: { id: 'item-1', name: 'Nasi Kukus Ayam Berempah', price: 6.5 }, qty: 1, note: '' },
    { item: { id: 'item-2', name: 'Teh O Ais', price: 1.5 }, qty: 2, note: '' },
]

describe('Feature 7: Order notes per item', () => {
    it('saves a normal note on the matching cart line and trims outer spaces', () => {
        const updated = saveItemNote(sampleCart, 'item-1', '  Kurang pedas, sambal asing  ')
        expect(updated[0].note).toBe('Kurang pedas, sambal asing')
        expect(updated[1].note).toBe('')
    })

    it('trims a spaces-only note to an empty string', () => {
        const updated = saveItemNote(sampleCart, 'item-1', '     ')
        expect(updated[0].note).toBe('')
    })

    it('truncates a long note exceeding the maximum length', () => {
        const longInput = 'a'.repeat(MAX_NOTE_LENGTH + 25)
        const updated = saveItemNote(sampleCart, 'item-1', longInput)
        expect(updated[0].note).toHaveLength(MAX_NOTE_LENGTH)
    })
})