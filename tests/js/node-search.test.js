import { describe, expect, it } from 'vitest';
import { searchNodes } from '../../resources/js/composables/useNodeSearch.js';

const ITEMS = [
    { handle: 'payments.subscription_paused', label: 'Pausiert', group: 'Abo', description: 'Wenn jemand aussetzt.' },
    { handle: 'payments.subscription_ended', label: 'Beendet', group: 'Abo', description: null },
    { handle: 'send_email', label: 'E-Mail senden' },
];

const found = (term) => searchNodes(ITEMS, term).map((item) => item.handle);

describe('searching the node library', () => {
    it('finds every node of a group by the name of the group', () => {
        expect(found('abo')).toEqual(['payments.subscription_paused', 'payments.subscription_ended']);
    });

    it('finds everything under the visible heading', () => {
        expect(searchNodes(ITEMS, 'logik', 'Logik')).toEqual(ITEMS);
    });

    it('does not list a whole section for a few letters of its heading', () => {
        const handles = searchNodes(ITEMS, 'aus', 'Auslöser').map((item) => item.handle);

        expect(handles).toEqual(['payments.subscription_paused']);
    });

    it('finds a node by its description', () => {
        expect(found('aussetzt')).toEqual(['payments.subscription_paused']);
    });

    it('still finds label and handle, and ignores spaces around the term', () => {
        expect(found(' E-Mail ')).toEqual(['send_email']);
        expect(found('subscription_ended')).toEqual(['payments.subscription_ended']);
        expect(found('nichts')).toEqual([]);
    });
});
