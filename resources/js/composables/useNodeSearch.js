/**
 * What the search field of the node library looks through.
 *
 * Label and handle alone left a whole group unfindable: somebody typing
 * "Subscriptions" sees the group heading in the unfiltered list and gets
 * nothing, because no single node carries the word in its own label.
 *
 * @param {Array<{label?: string, handle?: string, group?: string, description?: string}>} items
 * @param {string} term
 */
export function searchNodes(items, term) {
    const needle = String(term ?? '').trim().toLowerCase();

    return items.filter((item) =>
        [item.label, item.handle, item.group, item.description].some((text) =>
            String(text ?? '').toLowerCase().includes(needle),
        ),
    );
}
