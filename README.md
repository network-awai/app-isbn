# app-isbn

ISBN (ISO 2108) book registry: check digits of ISBN-10 and ISBN-13, conversion between them, and the registry commands.
The design is in [`docs/isbn-aiueos-dapp.md`](docs/isbn-aiueos-dapp.md).

## License

`SPDX-License-Identifier: AGPL-3.0-or-later`

The [GNU Affero General Public License version 3 or later](LICENSE) applies to
the source files in `kotoba/src/` and `kotoba/test/` that carry this identifier,
to the check-digit source `aiueos/isbn_judgment.cljk` and the file built from it,
and to the original documentation:
this README,
[`AGENTS.md`](AGENTS.md),
[`docs/isbn-aiueos-dapp.md`](docs/isbn-aiueos-dapp.md) and
[`kotoba/README.md`](kotoba/README.md).

The license does not cover:

- data, numbers and records of the International ISBN Agency and the national ISBN agencies;
- the text of ISO 2108 or of any other standard;
- third-party material, including cited examples and packages with their own
  terms.

Bibliographic data that the app reads from other services, and the text of the
works it points to, keep their own terms.
