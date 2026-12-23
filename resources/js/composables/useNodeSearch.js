/**
 * What the search field of the node library looks through.
 *
 * Label and handle alone left a whole group unfindable: no single node carries
 * the name of its group in its own label. The heading of the section counts
 * too, because that is the word somebody has in front of them, but only from
 * its start and from four letters on: "aus" must not list every "Auslöser".
 *
 * @param {Array<{label?: string, handle?: string, group?: string, description?: string}>} items
 * @param {string} term
 * @param {string} [heading] the visible heading these items stand under
 */
export function searchNodes(items, term, heading = '') {
    const needle = String(term ?? '').trim().toLowerCase();

    if (needle.length >= 4 && String(heading ?? '').toLowerCase().startsWith(needle)) return items;

    return items.filter((item) =>
        [item.label, item.handle, item.group, item.description].some((text) =>
            String(text ?? '').toLowerCase().includes(needle),
        ),
    );
}
