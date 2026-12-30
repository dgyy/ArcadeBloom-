# Retire placeholder listings

Accepted 2026-12-30. Supersedes the public archive provision of ADR-0012.

Keep only listings with a usable destination, a game-specific introduction
and practical instructions. Remove retired records from the catalogue and
drop aliases that point to them. Redirect the old archive to search. Keep
the discovery thresholds and attribution requirements unchanged.

The cleanup removed 1,872 template records, 13 entries with development
notes in place of usable instructions and nine repeatedly unavailable
destinations. The 250 retained entries keep their IDs and detail URLs.
An HTTP response alone does not establish that a game is playable.

Historical import data is not a publication source. Validation rejects known
placeholder formulas. To restore a listing, recover its metadata from
commit 2ae235d, check the author's current play URL and supply specific
instructions before publishing it again.
