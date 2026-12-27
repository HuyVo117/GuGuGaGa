"""Canonical output order for the Vietnamese food classifier."""

CLASSES = (
    "Banh beo",
    "Banh bot loc",
    "Banh can",
    "Banh canh",
    "Banh chung",
    "Banh cuon",
    "Banh duc",
    "Banh gio",
    "Banh khot",
    "Banh mi",
    "Banh pia",
    "Banh tet",
    "Banh trang nuong",
    "Banh xeo",
    "Bun bo Hue",
    "Bun dau mam tom",
    "Bun mam",
    "Bun rieu",
    "Bun thit nuong",
    "Ca kho to",
    "Canh chua",
    "Cao lau",
    "Chao long",
    "Com tam",
    "Goi cuon",
    "Hu tieu",
    "Mi quang",
    "Nem chua",
    "Pho",
    "Xoi xeo",
)


def require_food_labels(labels, split):
    """Reject datasets whose ImageFolder indices differ from the classifier."""
    labels = tuple(labels)
    if labels == CLASSES:
        return
    missing = sorted(set(CLASSES) - set(labels))
    unexpected = sorted(set(labels) - set(CLASSES))
    details = []
    if missing:
        details.append("missing: " + ", ".join(missing))
    if unexpected:
        details.append("unexpected: " + ", ".join(unexpected))
    if not details:
        details.append("labels are not in classifier order")
    raise ValueError(f"{split}: " + "; ".join(details))
